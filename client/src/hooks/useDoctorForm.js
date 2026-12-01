// client/src/hooks/useDoctorForm.js

// Manages doctor form state, editing, selection, and CRUD actions via apiClient.
// Keeps doctor form and API logic outside the Doctors page.

import { useState } from "react";

import apiClient from "../utils/apiClient";
import {
  cleanDoctorForm,
  createFormFromDoctor,
  resetDoctorForm,
} from "../utils/doctor/doctorFunctions";
import { validateDoctorForm } from "../utils/doctor/doctorValidation";

export function useDoctorForm(fetchDoctors, onClose) {
  // Store the current doctor form values.
  const [form, setForm] = useState(resetDoctorForm);

  // Track the doctor currently being edited.
  const [editingId, setEditingId] = useState(null);

  // Track validation or API submission errors.
  const [formError, setFormError] = useState("");

  // Track the doctor currently opened in the details modal.
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Update a standard form field.
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
    setFormError("");
  }

  // Load an existing doctor into the edit form.
  function editDoctor(doctor) {
    if (!doctor) {
      return;
    }

    setEditingId(doctor._id);
    setForm(createFormFromDoctor(doctor));
    setFormError("");
  }

  // Clear the form and exit edit mode.
  function resetForm() {
    setForm(resetDoctorForm());
    setEditingId(null);
    setFormError("");
  }

  // Create or update a doctor through the API.
  async function saveDoctor(event) {
    event.preventDefault();
    setFormError("");

    try {
      const cleanedForm = cleanDoctorForm(form);
      const validationError = validateDoctorForm(cleanedForm);

      if (validationError) {
        setFormError(validationError);
        return false;
      }

      const url = editingId ? `/api/doctors/${editingId}` : "/api/doctors";
      const method = editingId ? "PUT" : "POST";

      await apiClient(url, {
        method,
        body: cleanedForm,
      });

      resetForm();
      await fetchDoctors();
      onClose?.();

      return true;
    } catch (error) {
      console.error("Failed to save doctor:", error);
      setFormError(error?.message || "Failed to save doctor.");

      return false;
    }
  }

  // Delete a doctor and refresh the doctor list.
  async function deleteDoctor(id) {
    if (!id) {
      return false;
    }

    try {
      await apiClient(`/api/doctors/${id}`, {
        method: "DELETE",
      });

      setSelectedDoctor((currentDoctor) =>
        currentDoctor?._id === id ? null : currentDoctor,
      );

      await fetchDoctors();

      return true;
    } catch (error) {
      console.error("Failed to delete doctor:", error);

      return false;
    }
  }

  return {
    form,
    setForm,
    editingId,
    formError,
    selectedDoctor,
    setSelectedDoctor,

    handleChange,
    editDoctor,
    resetForm,
    saveDoctor,
    deleteDoctor,
  };
}
