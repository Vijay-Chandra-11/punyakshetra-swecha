// src/lib/api/categories.ts

import { apiClient } from ".";
import { Category } from "@/types/api";

/**
 * Get all categories.
 * @returns A promise that resolves to an array of categories.
 */
export const getCategories = (): Promise<Category[]> => {
  return apiClient<Category[]>("/api/v1/categories/", { // [cite: apis.json]
    method: "GET",
  });
};

/**
 * Create a new category.
 * @param categoryData The data for the new category.
 * @returns A promise that resolves to the newly created category.
 */
export const createCategory = (categoryData: Category): Promise<Category> => {
  return apiClient<Category>("/api/v1/categories/", { // [cite: apis.json]
    method: "POST",
    body: JSON.stringify(categoryData),
  });
};

/**
 * Get a specific category by its ID.
 * @param categoryId The ID of the category.
 * @returns A promise that resolves to the category's data.
 */
export const getCategory = (categoryId: string): Promise<Category> => {
  return apiClient<Category>(`/api/v1/categories/${categoryId}`, { // [cite: apis.json]
    method: "GET",
  });
};

/**
 * Update an existing category.
 * @param categoryId The ID of the category to update.
 * @param categoryData The data to update.
 * @returns A promise that resolves to the updated category data.
 */
export const updateCategory = (
  categoryId: string,
  categoryData: Category
): Promise<Category> => {
  return apiClient<Category>(`/api/v1/categories/${categoryId}`, { // [cite: apis.json]
    method: "PUT",
    body: JSON.stringify(categoryData),
  });
};

/**
 * Delete a category.
 * @param categoryId The ID of the category to delete.
 * @returns A promise that resolves when the deletion is successful.
 */
export const deleteCategory = (categoryId: string): Promise<void> => {
  return apiClient<void>(`/api/v1/categories/${categoryId}`, { // [cite: apis.json]
    method: "DELETE",
  });
};
