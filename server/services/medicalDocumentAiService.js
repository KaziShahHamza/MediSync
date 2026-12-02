// server/services/medicalDocumentAiService.js

// Provides shared Gemini analysis for medical reports and prescriptions.
// Enforces HTTPS Cloudinary image retrieval limits before AI summarization.

import { GoogleGenAI } from "@google/genai";

import { getMedicalDocumentPrompt } from "../prompts/medicalDocumentPrompts.js";
import { fetchCloudinaryImage } from "../utils/cloudinaryImageFetch.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Downloads and base64-encodes a verified Cloudinary document image for Gemini.
async function prepareImage(imageUrl) {
  const { buffer, mimeType } = await fetchCloudinaryImage(imageUrl);

  return {
    base64Image: buffer.toString("base64"),
    mimeType,
  };
}

// Generates a summary for a supported medical document type.
export async function generateMedicalDocumentSummary(
  imageUrl,
  documentType,
  language = "en",
) {
  const { base64Image, mimeType } = await prepareImage(imageUrl);

  const prompt = getMedicalDocumentPrompt(documentType, language);

  // Send the prepared image and prompt to Gemini.
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite",

    contents: [
      {
        inlineData: {
          mimeType,
          data: base64Image,
        },
      },
      {
        text: prompt,
      },
    ],

    config: {
      temperature: 0.2,
      maxOutputTokens: 300,
    },
  });

  // Return only the generated summary text.
  return response.text.trim();
}
