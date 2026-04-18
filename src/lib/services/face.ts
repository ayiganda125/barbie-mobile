/**
 * Face Analysis API Service
 * Handles face enrollment, liveness detection, recognition, and verification
 */

import { apiClient } from "./api-client";
import {
    FaceRecognitionResult,
    FaceSampleResponse,
    FaceVerificationResult,
    LivenessPublicOut,
} from "./types";

export const faceService = {
  /**
   * Enroll a face sample for a person
   * @param file - Image file with face
   * @param personId - UUID of the person
   */
  async enrollFace(
    file: { uri: string; type: string; name: string },
    personId: string
  ): Promise<FaceSampleResponse> {
    return apiClient.uploadFile<FaceSampleResponse>(
      "/live/face_enrollment",
      file,
      { id: personId }
    );
  },

  /**
   * Check if a face is live (anti-spoofing)
   * @param file - Image file with face
   */
  async checkLiveness(file: {
    uri: string;
    type: string;
    name: string;
  }): Promise<LivenessPublicOut> {
    return apiClient.uploadFile<LivenessPublicOut>(
      "/live/check_liveness",
      file
    );
  },

  /**
   * Recognize a face against enrolled embeddings
   * @param file - Image file with face to recognize
   */
  async recognizeFace(file: {
    uri: string;
    type: string;
    name: string;
  }): Promise<FaceRecognitionResult> {
    return apiClient.uploadFile<FaceRecognitionResult>(
      "/live/recognize",
      file
    );
  },

  /**
   * Verify if a face matches a known person
   * @param file - Image file with face
   * @param personId - UUID of person to verify against
   */
  async verifyFace(
    file: { uri: string; type: string; name: string },
    personId: string
  ): Promise<FaceVerificationResult> {
    return apiClient.uploadFile<FaceVerificationResult>(
      "/live/verify",
      file,
      { id: personId }
    );
  },

  /**
   * Get enrollment status for a person
   */
  async getEnrollmentStatus(personId: string): Promise<{
    is_enrolled: boolean;
    sample_count: number;
    last_enrolled: string | null;
  }> {
    return apiClient.get(
      `/live/enrollment_status?id=${personId}`
    );
  },

  /**
   * Get face samples for a person
   */
  async getFaceSamples(personId: string): Promise<FaceSampleResponse[]> {
    return apiClient.get<FaceSampleResponse[]>(
      `/live/face_samples?id=${personId}`
    );
  },

  /**
   * Delete face sample
   */
  async deleteFaceSample(sampleId: string): Promise<void> {
    return apiClient.delete(`/live/face_samples/${sampleId}`);
  },

  /**
   * Clear all face samples for a person
   */
  async clearFaceSamples(personId: string): Promise<void> {
    return apiClient.post(`/live/clear_embeddings`, { id: personId });
  },
};
