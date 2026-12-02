// client/src/hooks/settings/useProfilePhoto.js

// Handles profile photo upload, backend persistence, and photo removal.
// Uploads images directly to Cloudinary and persists photo metadata via apiClient.

import apiClient from "../../utils/apiClient";
import { uploadToCloudinary } from "../../utils/uploadToCloudinary";

export default function useProfilePhoto({
  userInfo,
  setUserInfo,
  setPhotoLoading,
  fileInputRef,
}) {
  // Uploads a selected profile image and saves its Cloudinary metadata.
  async function handlePhotoSelect(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    // Validate the selected file before uploading.
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Profile photo must be smaller than 5 MB.");
      return;
    }

    setPhotoLoading(true);

    try {
      // Compress and upload the profile photo to Cloudinary (512px @ 0.80).
      const { secureUrl, publicId } = await uploadToCloudinary(file, {
        folder: "MediSync/profile-photos",
        preset: "profilePhoto",
        errorMessage: "Failed to upload profile photo.",
      });

      // Save the uploaded photo metadata to the user account.
      const saveData = await apiClient("/api/profile/photo", {
        method: "PUT",
        body: {
          profilePhotoUrl: secureUrl,
          profilePhotoPublicId: publicId,
        },
      });

      setUserInfo(saveData.user);

      alert("Profile photo updated successfully.");
    } catch (err) {
      console.error("Profile photo upload failed:", err);

      alert(err.message || "Failed to update profile photo.");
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

    const confirmed = window.confirm("Remove your profile photo?");

    if (!confirmed) return;

    setPhotoLoading(true);

    try {
      // Request profile photo removal from the backend.
      const data = await apiClient("/api/profile/photo", {
        method: "DELETE",
      });

      setUserInfo(data.user);

      alert("Profile photo removed.");
    } catch (err) {
      console.error("Profile photo removal failed:", err);

      alert(err.message || "Failed to remove profile photo.");
    } finally {
      setPhotoLoading(false);
    }
  }

  return {
    handlePhotoSelect,
    handleRemovePhoto,
  };
}
