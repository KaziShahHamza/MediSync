// client/src/context/MedicineContext.jsx

// Provides medicine state and API operations for authenticated users.
// Handles medicine CRUD operations via apiClient and Cloudinary image uploads.

import { createContext, useCallback, useEffect, useState } from "react";

import apiClient from "../utils/apiClient";
import { uploadToCloudinary } from "../utils/uploadToCloudinary";
import { useAuth } from "./AuthContext";

const MedicineContext = createContext(null);

export const MAX_MEDICINES_PER_USER = 10;

// Provides medicine data and operations to child components.
export function MedicineProvider({ children }) {
  const { user } = useAuth();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetches all medicines belonging to the authenticated user.
  const fetchMedicines = useCallback(async () => {
    if (!user) {
      setMedicines([]);
      return;
    }

    setLoading(true);

    try {
      const data = await apiClient("/api/medicines");

      setMedicines(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Compresses and uploads a medicine image directly to Cloudinary (1200px @ 0.80).
  async function uploadMedicineImage(file) {
    if (!file) {
      return null;
    }

    const { secureUrl } = await uploadToCloudinary(file, {
      preset: "medicine",
      errorMessage: "Failed to upload medicine image.",
    });

    return secureUrl;
  }

  // Saves a new or existing medicine using the appropriate API method.
  async function saveMedicine(medicineData) {
    if (!user) {
      throw new Error("You must be logged in to save a medicine.");
    }

    // Only enforce the limit when creating a new medicine.
    // Existing medicines can always be edited.
    if (!medicineData._id && medicines.length >= MAX_MEDICINES_PER_USER) {
      throw new Error(
        `You can add a maximum of ${MAX_MEDICINES_PER_USER} medicines.`,
      );
    }

    setLoading(true);

    try {
      let imageUrl = medicineData.imageUrl || "";

      if (medicineData.imageFile) {
        imageUrl = await uploadMedicineImage(medicineData.imageFile);
      }

      const isStrip = medicineData.pricingType === "strip";

      // Builds the backend payload according to pricing type.
      const payload = {
        name: medicineData.name,
        type: medicineData.type,
        pricingType: medicineData.pricingType,
        dosage: isStrip ? medicineData.dosage : [],
        pricePerStrip: isStrip ? medicineData.pricePerStrip : null,
        piecesPerStrip: isStrip ? medicineData.piecesPerStrip : null,
        pricePerUnit: isStrip ? null : medicineData.pricePerUnit,
        unitsPerMonth: isStrip ? null : medicineData.unitsPerMonth,
        imageUrl,
        startDate: medicineData.startDate,
        endDate: medicineData.isActive ? null : medicineData.endDate,
        isActive: medicineData.isActive,
      };

      const url = medicineData._id
        ? `/api/medicines/${medicineData._id}`
        : "/api/medicines";

      const method = medicineData._id ? "PUT" : "POST";

      const data = await apiClient(url, {
        method,
        body: payload,
      });

      await fetchMedicines();

      return data;
    } finally {
      setLoading(false);
    }
  }

  // Creates a new medicine record.
  async function createMedicine(medicineData) {
    return saveMedicine(medicineData);
  }

  // Updates an existing medicine record.
  async function updateMedicine(id, medicineData) {
    return saveMedicine({
      ...medicineData,
      _id: id,
    });
  }

  // Deletes a medicine and removes it from local state.
  async function deleteMedicine(id) {
    if (!user) {
      throw new Error("You must be logged in to delete a medicine.");
    }

    setLoading(true);

    try {
      const data = await apiClient(`/api/medicines/${id}`, {
        method: "DELETE",
      });

      setMedicines((current) =>
        current.filter((medicine) => medicine._id !== id),
      );

      return data;
    } finally {
      setLoading(false);
    }
  }

  // Loads medicines automatically when the authenticated user changes.
  useEffect(() => {
    fetchMedicines().catch((error) => {
      console.error("Failed to fetch medicines:", error);
    });
  }, [fetchMedicines]);

  const medicineLimitReached = medicines.length >= MAX_MEDICINES_PER_USER;

  return (
    <MedicineContext.Provider
      value={{
        medicines,
        setMedicines,
        loading,
        fetchMedicines,
        createMedicine,
        updateMedicine,
        deleteMedicine,
        medicineLimitReached,
        maxMedicines: MAX_MEDICINES_PER_USER,
      }}
    >
      {children}
    </MedicineContext.Provider>
  );
}

export { MedicineContext };
