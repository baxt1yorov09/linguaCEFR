// API client for FastAPI backend

import type { User, Teacher } from "./types"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || ""
console.log("API_BASE =", API_BASE)

// Token management
export const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
};

export const setToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("access_token", token);
};

export const removeToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("access_token");
};

// API request helper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  console.log("TOKEN SENT:", token)
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (typeof options.headers === "object" && !Array.isArray(options.headers)) {
    if (options.headers instanceof Headers) {
      options.headers.forEach((value, key) => {
        headers[key] = value;
      });
    } else {
      Object.assign(headers, options.headers);
    }
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const error = await response.json();
        errorMessage = error.detail || error.message || errorMessage;
      } catch {
        // If response is not JSON, use status text
        errorMessage = response.statusText || errorMessage;
      }
      throw new Error(errorMessage);
    }

    // Handle empty responses
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const text = await response.text();
      return text ? JSON.parse(text) : ({} as T);
    }
    return {} as T;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Failed to connect to server. Please check if the backend is running.");
    }
    throw error;
  }
}

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
          const error = await response.json();
          errorMessage = error.detail || error.message || errorMessage;
        } catch {
          // If response is not JSON, use status text
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      // Store the token from response
      if (data.access_token) {
        setToken(data.access_token);
      }
      return data;
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new Error("Failed to connect to server. Please check if the backend is running.");
      }
      throw error;
    }
  },

  register: async (data: { email: string; password: string; full_name?: string; cefr_level?: string }) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    const responseData = await res.json()
    if (!res.ok) {
      throw new Error(responseData?.detail?.[0]?.msg || responseData?.message || "Registration failed")
    }
    if (responseData.access_token) {
      setToken(responseData.access_token)
    }
    return responseData
  },

  verify: async (token: string) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/verify?token=${encodeURIComponent(token)}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data?.detail || "Verification failed")
    return data
  },

  logout: () => {
    removeToken();
  },
};

// Users API
export const usersApi = {
  getMe: async (): Promise<User> => {
    return apiRequest<User>("/api/v1/users/me");
  },

  updateMe: async (data: { full_name?: string; cefr_level?: string }) => {
    return apiRequest("/api/v1/users/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },
};

// Movies API
export const moviesApi = {
  getMovies: async (params?: { level?: string; category?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.level) queryParams.append("level", params.level);
    if (params?.category) queryParams.append("category", params.category);
    const query = queryParams.toString();
    return apiRequest(`/api/v1/movies${query ? `?${query}` : ""}`);
  },

  getMovie: async (id: number) => {
    return apiRequest(`/api/v1/movies/${id}`);
  },

  likeMovie: async (id: number) => {
    return apiRequest(`/api/v1/movies/${id}/like`, {
      method: "POST",
    });
  },

  viewMovie: async (id: number) => {
    return apiRequest(`/api/v1/movies/${id}/view`, {
      method: "POST",
    });
  },
};

// Dashboard API
export const dashboardApi = {
  getStats: async () => {
    return apiRequest("/api/v1/dashboard/stats");
  },

  getRecentActivity: async (limit: number = 10) => {
    return apiRequest(`/api/v1/dashboard/recent-activity?limit=${limit}`);
  },
};

// Vocabulary API
export const vocabularyApi = {
  getVocabulary: async (cefrLevel: string, category?: string, limit: number = 50) => {
    const params = new URLSearchParams({ cefr_level: cefrLevel, limit: limit.toString() });
    if (category) params.append("category", category);
    return apiRequest(`/api/v1/vocabulary?${params.toString()}`);
  },

  getIdioms: async (cefrLevel: string, category?: string, limit: number = 20) => {
    const params = new URLSearchParams({ cefr_level: cefrLevel, limit: limit.toString() });
    if (category) params.append("category", category);
    return apiRequest(`/api/v1/vocabulary/idioms?${params.toString()}`);
  },

  getMyProgress: async () => {
    return apiRequest("/api/v1/vocabulary/my-progress");
  },

  reviewVocabulary: async (vocabularyId: number, correct: boolean) => {
    return apiRequest(`/api/v1/vocabulary/${vocabularyId}/review?correct=${correct}`, {
      method: "POST",
    });
  },
};

// Tests API
export const testsApi = {
  getTests: async (cefrLevel?: string, testType?: string) => {
    const params = new URLSearchParams();
    if (cefrLevel) params.append("cefr_level", cefrLevel);
    if (testType) params.append("test_type", testType);
    const query = params.toString();
    return apiRequest(`/api/v1/tests${query ? `?${query}` : ""}`);
  },

  getTest: async (testId: number) => {
    return apiRequest(`/api/v1/tests/${testId}`);
  },

  getMyResults: async () => {
    return apiRequest("/api/v1/tests/results/my");
  },

  submitTest: async (testId: number, answers: Record<string, string>, timeTakenMinutes?: number) => {
    return apiRequest(`/api/v1/tests/${testId}/submit`, {
      method: "POST",
      body: JSON.stringify({ answers, time_taken_minutes: timeTakenMinutes }),
    });
  },
};

// Practice API
export const practiceApi = {
  createSession: async (cefrLevel: string, topic?: string) => {
    return apiRequest("/api/v1/practice/sessions", {
      method: "POST",
      body: JSON.stringify({ cefr_level: cefrLevel, topic }),
    });
  },

  getSessions: async (limit: number = 20) => {
    return apiRequest(`/api/v1/practice/sessions?limit=${limit}`);
  },

  getSession: async (sessionId: number) => {
    return apiRequest(`/api/v1/practice/sessions/${sessionId}`);
  },

  addMessage: async (sessionId: number, content: string) => {
    return apiRequest(`/api/v1/practice/sessions/${sessionId}/message`, {
      method: "POST",
      body: JSON.stringify({ content }),
    });
  },

  endSession: async (sessionId: number, aiScore?: number, aiFeedback?: string) => {
    const params = new URLSearchParams();
    if (aiScore !== undefined) params.append("ai_score", aiScore.toString());
    if (aiFeedback) params.append("ai_feedback", aiFeedback);
    const query = params.toString();
    return apiRequest(`/api/v1/practice/sessions/${sessionId}/end${query ? `?${query}` : ""}`, {
      method: "POST",
    });
  },
};

// Friends API
export const friendsApi = {
  getFriends: async () => {
    return apiRequest("/api/v1/friends");
  },

  getRequests: async () => {
    return apiRequest("/api/v1/friends/requests");
  },

  sendRequest: async (friendId: number) => {
    return apiRequest("/api/v1/friends/request", {
      method: "POST",
      body: JSON.stringify({ friend_id: friendId }),
    });
  },

  acceptRequest: async (requestId: number) => {
    return apiRequest(`/api/v1/friends/requests/${requestId}/accept`, {
      method: "POST",
    });
  },

  rejectRequest: async (requestId: number) => {
    return apiRequest(`/api/v1/friends/requests/${requestId}/reject`, {
      method: "POST",
    });
  },
};

// Leaderboard API
export const leaderboardApi = {
  getLeaderboard: async (limit: number = 50) => {
    return apiRequest(`/api/v1/leaderboard?limit=${limit}`);
  },
};

// Teachers API
export const teachersApi = {
  getTeachers: async (cefrLevel?: string, specialization?: string): Promise<Teacher[]> => {
    const params = new URLSearchParams();
    if (cefrLevel) params.append("cefr_level", cefrLevel);
    if (specialization) params.append("specialization", specialization);
    const query = params.toString();
    return apiRequest<Teacher[]>(`/api/v1/teachers${query ? `?${query}` : ""}`);
  },

  getTeacher: async (teacherId: number) => {
    return apiRequest(`/api/v1/teachers/${teacherId}`);
  },

  bookLesson: async (teacherId: number, scheduledAt: string, durationMinutes: number = 60, notes?: string) => {
    return apiRequest(`/api/v1/teachers/${teacherId}/book`, {
      method: "POST",
      body: JSON.stringify({
        scheduled_at: scheduledAt,
        duration_minutes: durationMinutes,
        notes,
      }),
    });
  },

  getMyBookings: async () => {
    return apiRequest("/api/v1/teachers/my-bookings");
  },
};

// Subscription API
export const subscriptionApi = {
  getCurrent: async () => {
    return apiRequest("/api/v1/subscription/current");
  },

  createSubscription: async (tier: string, paymentMethod: string = "stripe") => {
    return apiRequest("/api/v1/subscription/create", {
      method: "POST",
      body: JSON.stringify({ tier, payment_method: paymentMethod }),
    });
  },

  getPayments: async () => {
    return apiRequest("/api/v1/subscription/payments");
  },
};
console.log("API_BASE =", API_BASE)
