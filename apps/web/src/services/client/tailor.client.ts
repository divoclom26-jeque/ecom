import { TailorProfile, StitchingServiceItem } from "@ecom/types";
import { ApiClient } from "./api.client";

interface TailorsApiResponse {
  success: boolean;
  count: number;
  tailors: TailorProfile[];
  services: StitchingServiceItem[];
}

export const TailorClient = {
  /**
   * Fetch tailors with city and specialization filtering
   */
  async getTailors(filters?: {
    city?: string;
    specialization?: string;
    q?: string;
  }): Promise<{ tailors: TailorProfile[]; services: StitchingServiceItem[] }> {
    const response = await ApiClient.get<TailorsApiResponse>("/tailors", {
      city: filters?.city,
      specialization: filters?.specialization,
      q: filters?.q,
    });

    return {
      tailors: response.tailors || [],
      services: response.services || [],
    };
  },
};
