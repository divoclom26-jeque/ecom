export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  count?: number;
}

export class ApiClient {
  private static BASE_URL = "/api";

  private static async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.BASE_URL}${endpoint}`;
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `HTTP error! status: ${response.status}`
        );
      }

      return (await response.json()) as T;
    } catch (error) {
      console.error(`API call failed [${endpoint}]:`, error);
      throw error;
    }
  }

  static async get<T>(
    endpoint: string,
    params?: Record<string, string | number | undefined>
  ): Promise<T> {
    let queryString = "";
    if (params) {
      const filteredParams = Object.entries(params).filter(
        ([, v]) => v !== undefined && v !== ""
      ) as [string, string][];

      if (filteredParams.length > 0) {
        queryString = `?${new URLSearchParams(filteredParams).toString()}`;
      }
    }

    return this.request<T>(`${endpoint}${queryString}`, { method: "GET" });
  }

  static async post<T>(endpoint: string, body: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    });
  }
}
