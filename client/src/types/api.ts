// client/src/types/api.ts

// Defines shared client-side TypeScript interfaces for MediSync API contracts.
// Mirrors server Mongoose models and Zod validation response payloads.

export interface ApiFieldError {
  field: string;
  message: string;
}

export interface ApiErrorPayload {
  message?: string;
  code?: string;
  errors?: ApiFieldError[];
  [key: string]: unknown;
}

export type UserRole = "user" | "demo" | "guest";

export interface UserSession {
  _id: string;
  id?: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  profilePhotoUrl?: string;
  isEmailVerified?: boolean;
  guestExpiresAt?: string | null;
  guestAiRequestsUsed?: number;
  guestUploadsUsed?: number;
}

export interface EmergencyContact {
  relation: string;
  name: string;
  phone: string;
  email: string;
}

export interface ProfileLocation {
  streetAddress: string;
  district: string;
  upazila: string;
}

export interface ProfileData {
  _id?: string;
  user?: string;
  name?: string;
  profilePhotoUrl?: string;
  dob: string | null;
  gender: "" | "Male" | "Female" | "Other";
  height: {
    feet: number | null;
    inches: number | null;
  };
  bloodGroup: string;
  allergies: string;
  chronicIllnesses: string[];
  surgeries: string;
  emergencyContacts: EmergencyContact[];
  bloodDonorStatus: "" | "yes" | "no" | "willingly";
  bloodDonationCompensation: "" | "500" | "none";
  lastBloodDonation: string | null;
  bloodDonationContactNumber: string;
  location: ProfileLocation;
}

export interface DosageItem {
  time: "morning" | "noon" | "night";
  quantity: number;
}

export interface MedicineItem {
  _id: string;
  name: string;
  type: string;
  pricingType: "strip" | "unit";
  pricePerStrip: number | null;
  piecesPerStrip: number | null;
  pricePerUnit: number | null;
  unitsPerMonth: number | null;
  dosage: DosageItem[];
  imageUrl: string;
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface HealthLogItem {
  _id: string;
  type: "bp" | "diabetes" | "weight";
  High?: number;
  Low?: number;
  glucose?: number;
  glucoseTiming?: "fasting" | "postMeal" | "random";
  recordedAt?: string;
  weight?: number;
  note?: string;
  createdAt: string;
}

export interface MedicalRecordItem {
  _id: string;
  title: string;
  imageUrl: string;
  aiSummary: string | null;
  aiAnalyzedAt: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface AIChatMessage {
  _id?: string;
  role: "user" | "assistant";
  content: string;
  createdAt?: string;
}

export interface AIChatConversation {
  _id: string;
  title: string;
  messages: AIChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface BloodRequestItem {
  _id: string;
  bloodGroup: string;
  bagsNeeded: number;
  neededWithinDays: number;
  compensationOffered: boolean;
  location: {
    district: string;
    upazila: string;
  };
  hospital: {
    name: string;
    address: string;
  };
  contactPhone: string;
  requesterName: string;
  notes: string;
  createdAt: string;
  expiresAt: string;
}
