// client/src/hooks/useMedicalRecordPage.js

// Manages medical record upload, deletion, selection, and image zoom.
// Keeps Cloudinary upload, apiClient persistence, and modal state outside the page component.

import { useState } from "react";

import apiClient from "../utils/apiClient";
import { validateMedicalRecordUpload } from "../utils/medicalRecordValidation";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export default function useMedicalRecordPage({
  records,
  fetchRecords,
  config,
  limitReached = false,
  maxRecords = null,
}) {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [selected, setSelected] = useState(null);

  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [formError, setFormError] = useState("");

  const [zoom, setZoom] = useState(1);

  // Increase image zoom up to the maximum supported scale.
  const zoomIn = () => {
    setZoom((previousZoom) => Math.min(previousZoom + 0.25, 3));
  };

  // Decrease image zoom down to the minimum supported scale.
  const zoomOut = () => {
    setZoom((previousZoom) => Math.max(previousZoom - 0.25, 0.5));
  };

  // Restore the image to its default zoom level.
  const resetZoom = () => {
    setZoom(1);
  };

  // Close the selected record modal and restore zoom.
  const closeModal = () => {
    setSelected(null);
    resetZoom();
  };

  // Store the selected upload file.
  const handleFileChange = (event) => {
    setFile(event.target.files?.[0] || null);
    setFormError("");
  };

  // Update the document title and clear prior validation errors.
  const handleTitleChange = (nextTitle) => {
    setTitle(nextTitle);
    setFormError("");
  };

  // Upload an image, save its record, and trigger AI analysis.
  async function handleUpload() {
    setFormError("");

    if (limitReached) {
      setFormError(
        `You can add a maximum of ${maxRecords} ${config.plural}. Delete an existing ${config.singular} to add a new one.`,
      );
      return;
    }

    const validationError = validateMedicalRecordUpload({
      title,
      file,
      singular: config.singular,
    });

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setLoading(true);
    setUploadStatus("Uploading image...");

    try {
      const formData = new FormData();

      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);
      formData.append("folder", config.folder);

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const uploadData = await uploadResponse.json().catch(() => ({}));

      if (!uploadResponse.ok) {
        throw new Error(uploadData.error?.message || "Failed to upload image.");
      }

      setUploadStatus("Saving medical record...");

      const record = await apiClient(config.apiPath, {
        method: "POST",
        body: {
          title: title.trim(),
          imageUrl: uploadData.secure_url,
        },
      });

      setUploadStatus("Analyzing document with AI...");

      // AI analysis is best-effort and should not fail the saved record.
      try {
        await apiClient(`${config.apiPath}/${record._id}/analyze`, {
          method: "POST",
        });
      } catch (analysisError) {
        console.error("AI analysis failed:", analysisError);
      }

      setTitle("");
      setFile(null);

      await fetchRecords();
    } catch (error) {
      console.error(error);

      setFormError(error?.message || `Failed to upload ${config.singular}.`);
    } finally {
      setLoading(false);
      setUploadStatus("");
    }
  }

  // Delete a medical record and refresh the record collection.
  async function deleteRecord(id) {
    if (!window.confirm(`Delete ${config.singular}?`)) {
      return;
    }

    try {
      await apiClient(`${config.apiPath}/${id}`, {
        method: "DELETE",
      });

      if (selected?._id === id) {
        setSelected(null);
        resetZoom();
      }

      await fetchRecords();
    } catch (error) {
      console.error(`Failed to delete ${config.singular}:`, error);

      alert(error?.message || `Failed to delete ${config.singular}.`);
    }
  }

  return {
    records,

    title,
    setTitle: handleTitleChange,

    file,
    setFile,

    selected,
    setSelected,

    loading,
    uploadStatus,
    formError,

    zoom,
    zoomIn,
    zoomOut,
    resetZoom,

    closeModal,

    handleFileChange,
    handleUpload,
    deleteRecord,

    limitReached,
    maxRecords,
  };
}
