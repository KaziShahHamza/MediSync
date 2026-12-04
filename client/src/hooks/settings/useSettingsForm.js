// client/src/hooks/settings/useSettingsForm.js

// Manages settings form state, validation, profile submission, and profile photo actions.

import { useEffect, useRef, useState } from "react";

import { useProfile } from "../../context/ProfileContext";
import { districtsData } from "../../data/districtsData";

import useProfilePhoto from "./useProfilePhoto";

import {
  createEmptyContact,
  initialForm,
  createFormFromProfile,
  buildProfilePayload,
} from "../../utils/settings/settingsForm";

import { validateSettingsForm } from "../../utils/settings/settingsHelpers";
import apiClient from "../../utils/apiClient";

export default function useSettingsForm() {
  const { profile, userInfo, fetchProfile, setProfile, setUserInfo, loading } =
    useProfile();

  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState({ type: "idle", message: "" });

  const fileInputRef = useRef(null);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) {
        clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!profile && !userInfo) return;

    setForm(createFormFromProfile(profile, userInfo));
  }, [profile, userInfo]);

  const selectedDistrict = districtsData.find(
    (district) => district.name === form.location.district,
  );

  const availableUpazilas = selectedDistrict?.upazilas || [];

  const { handlePhotoSelect, handleRemovePhoto } = useProfilePhoto({
    userInfo,
    setUserInfo,
    setPhotoLoading,
    fileInputRef,
  });

  function handleChange(event) {
    const { name, value } = event.target;

    const nextValue =
      name === "bloodDonationContactNumber" ? value.replace(/\D/g, "") : value;

    setForm((previous) => ({
      ...previous,
      [name]: nextValue,
    }));
  }
  
  function handleHeightChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      height: {
        ...previous.height,
        [name]: value,
      },
    }));
  }

  function handleLocationChange(field, value) {
    setForm((previous) => {
      if (field === "district") {
        return {
          ...previous,
          location: {
            ...previous.location,
            district: value,
            upazila: "",
          },
        };
      }

      return {
        ...previous,
        location: {
          ...previous.location,
          [field]: value,
        },
      };
    });
  }

  function toggleIllness(name) {
    setForm((previous) => {
      const exists = previous.chronicIllnesses.includes(name);

      return {
        ...previous,
        chronicIllnesses: exists
          ? previous.chronicIllnesses.filter((item) => item !== name)
          : [...previous.chronicIllnesses, name],
      };
    });
  }

  function toggleOtherIllness() {
    setForm((previous) => ({
      ...previous,
      hasOtherIllness: !previous.hasOtherIllness,
      otherIllnesses: previous.hasOtherIllness ? "" : previous.otherIllnesses,
    }));
  }

  function toggleAllergy(name) {
    setForm((previous) => {
      const exists = previous.selectedAllergies.includes(name);

      return {
        ...previous,
        selectedAllergies: exists
          ? previous.selectedAllergies.filter((item) => item !== name)
          : [...previous.selectedAllergies, name],
      };
    });
  }

  function toggleOtherAllergy() {
    setForm((previous) => ({
      ...previous,
      hasOtherAllergy: !previous.hasOtherAllergy,
      otherAllergies: previous.hasOtherAllergy ? "" : previous.otherAllergies,
    }));
  }

  function handleSurgeryChange(index, value) {
    setForm((previous) => ({
      ...previous,
      surgeryList: previous.surgeryList.map((item, itemIndex) =>
        itemIndex === index ? value : item,
      ),
    }));
  }

  function addSurgery() {
    setForm((previous) => {
      if (previous.surgeryList.length >= 10) return previous;
      return {
        ...previous,
        surgeryList: [...previous.surgeryList, ""],
      };
    });
  }

  function removeSurgery(index) {
    setForm((previous) => {
      if (previous.surgeryList.length <= 1) {
        return { ...previous, surgeryList: [""] };
      }

      return {
        ...previous,
        surgeryList: previous.surgeryList.filter(
          (_, itemIndex) => itemIndex !== index,
        ),
      };
    });
  }

  function addEmergencyContact() {
    if (form.emergencyContacts.length >= 3) return;

    setForm((previous) => ({
      ...previous,
      emergencyContacts: [...previous.emergencyContacts, createEmptyContact()],
    }));
  }

  function removeEmergencyContact(index) {
    setForm((previous) => ({
      ...previous,
      emergencyContacts: previous.emergencyContacts.filter(
        (_, contactIndex) => contactIndex !== index,
      ),
    }));
  }

  function handleEmergencyContactChange(index, field, value) {
    setForm((previous) => ({
      ...previous,
      emergencyContacts: previous.emergencyContacts.map(
        (contact, contactIndex) =>
          contactIndex === index ? { ...contact, [field]: value } : contact,
      ),
    }));
  }

  function handleDonationDateChange(field, value) {
    setForm((previous) => ({
      ...previous,
      lastBloodDonation: {
        ...previous.lastBloodDonation,
        [field]: value,
      },
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Client-side validation gives the user immediate feedback.
    const validationError = validateSettingsForm(form);

    if (validationError) {
      setSaveStatus({ type: "error", message: validationError });
      return;
    }

    if (statusTimerRef.current) {
      clearTimeout(statusTimerRef.current);
    }

    setSaving(true);
    setSaveStatus({ type: "idle", message: "" });

    const method = profile ? "PUT" : "POST";
    const payload = buildProfilePayload(form);

    try {
      const data = await apiClient("/api/profile", {
        method,
        body: payload,
      });

      setProfile(data.profile || data);

      if (data.user) {
        setUserInfo(data.user);
      }

      await fetchProfile({ silent: true });

      setSaveStatus({ type: "success", message: "Saved" });
      statusTimerRef.current = setTimeout(() => {
        setSaveStatus({ type: "idle", message: "" });
      }, 4000);
    } catch (err) {
      console.error("Profile save failed:", err);

      setSaveStatus({
        type: "error",
        message:
          err.message || "Something went wrong while saving your profile.",
      });
    } finally {
      setSaving(false);
    }
  }

  return {
    profile,
    userInfo,
    loading,
    form,
    saving,
    saveStatus,
    photoLoading,
    fileInputRef,
    availableUpazilas,
    handleChange,
    handleHeightChange,
    handleLocationChange,
    toggleIllness,
    toggleOtherIllness,
    toggleAllergy,
    toggleOtherAllergy,
    handleSurgeryChange,
    addSurgery,
    removeSurgery,
    addEmergencyContact,
    removeEmergencyContact,
    handleEmergencyContactChange,
    handleDonationDateChange,
    handlePhotoSelect,
    handleRemovePhoto,
    handleSubmit,
  };
}
