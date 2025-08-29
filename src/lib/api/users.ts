// src/lib/api/users.ts

import { apiClient } from ".";
import { UserRead, UserCreate, UserUpdate, MessageResponse, ContributionRead } from "@/types/api";

interface GetUsersParams {
  skip?: number;
  limit?: number;
}

/**
 * Fetches a paginated list of users.
 * @param params Optional parameters for pagination { skip, limit }.
 * @returns A promise that resolves to an array of users.
 */
export const getUsers = (params: GetUsersParams = {}): Promise<UserRead[]> => {
  const queryParams = new URLSearchParams({
    skip: (params.skip || 0).toString(),
    limit: (params.limit || 100).toString(),
  }).toString();
  return apiClient<UserRead[]>(`/api/v1/users/?${queryParams}`, { // [cite: apis.json]
    method: "GET",
  });
};

/**
 * Fetches a single user by their unique ID.
 * @param userId The UUID of the user.
 * @returns A promise resolving to the user's data.
 */
export const getUserById = (userId: string): Promise<UserRead> => {
  return apiClient<UserRead>(`/api/v1/users/${userId}`, { // [cite: apis.json]
    method: "GET",
  });
};

/**
 * Creates a new user.
 * @param userData The data for the new user.
 * @returns A promise resolving to the newly created user's data.
 */
export const createUser = (userData: UserCreate): Promise<UserRead> => {
  return apiClient<UserRead>("/api/v1/users/", { // [cite: apis.json]
    method: "POST",
    body: JSON.stringify(userData),
  });
};

/**
 * Updates a user's information.
 * @param userId The UUID of the user to update.
 * @param userData The new data for the user.
 * @returns A promise resolving to the updated user's data.
 */
export const updateUser = (userId: string, userData: UserUpdate): Promise<UserRead> => {
  return apiClient<UserRead>(`/api/v1/users/${userId}`, { // [cite: apis.json]
    method: "PUT",
    body: JSON.stringify(userData),
  });
};

/**
 * Deletes a user.
 * @param userId The UUID of the user to delete.
 * @returns A promise resolving to a success message.
 */
export const deleteUser = (userId: string): Promise<MessageResponse> => {
    return apiClient<MessageResponse>(`/api/v1/users/${userId}`, { // [cite: apis.json]
        method: "DELETE",
    });
};

/**
 * Get all records submitted by a user.
 * @param userId The ID of the user.
 * @returns A promise that resolves to the user's contribution data.
 */
export const getUserContributions = (userId: string): Promise<ContributionRead> => {
  return apiClient<ContributionRead>(`/api/v1/users/${userId}/contributions`, { // [cite: apis.json]
    method: "GET",
  });
};


