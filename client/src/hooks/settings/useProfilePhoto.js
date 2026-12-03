// client/src/hooks/settings/useProfilePhoto.js

// Handles profile photo upload, backend persistence, and photo removal.
// Reports status via onStatus callback instead of native browser alert popups.

import apiClient from "../../utils/apiClient";
import { uploadToCloudinary } from "../../utils/uploadToCloudinary";

export default function useProfilePhoto({
  userInfo,
  setUserInfo,
  setPhotoLoading,
  fileInputRef,
  onStatus,
}) {
  const notify = (type, text) => {
    if (onStatus) {
      onStatus({ type, text });
    }
  };

  // Uploads a selected profile image and saves its Cloudinary metadata.
  async function handlePhotoSelect(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      notify("error", "Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      notify("error", "Profile photo must be smaller than 5 MB.");
      return;
    }

    setPhotoLoading(true);

    try {
      const { secureUrl, publicId } = await uploadToCloudinary(file, {
        folder: "MediSync/profile-photos",
        preset: "profilePhoto",
        errorMessage: "Failed to upload profile photo.",
      });

      const saveData = await apiClient("/api/profile/photo", {
        method: "PUT",
        body: {
          profilePhotoUrl: secureUrl,
          profilePhotoPublicId: publicId,
        },
      });

      setUserInfo(saveData.user);
      notify("success", "Profile photo updated.");
    } catch (err) {
      console.error("Profile photo upload failed:", err);
      notify("error", err.message || "Failed to update profile photo.");
    } finally {
      setPhotoLoading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  // Removes the current profile photo through the backend.
  async function handleRemovePhoto() {
    if (!userInfo?.profilePhotoUrl) return;

    setPhotoLoading(true);

    try {
      const data = await apiClient("/api/profile/photo", {
        method: "DELETE",
      });

      setUserInfo(data.user);
      notify("success", "Profile photo removed.");
    } catch (err) {
      console.error("Profile photo removal failed:", err);
      notify("error", err.message || "Failed to remove profile photo.");
    } finally {
      setPhotoLoading(false);
    }
  }

  return {
    handlePhotoSelect,
    handleRemovePhoto,
  };
}
