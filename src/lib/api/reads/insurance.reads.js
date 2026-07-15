import { apiRequest } from "../apiClient";

export async function fetchInsuranceProducts({ category, sort } = {}) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (sort) params.set("sort", sort);
  const res = await apiRequest(`/api/insurance?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to load insurance products");
  const data = await res.json();
  return data.products;
}

export async function fetchInsuranceProductById(productId) {
  const res = await apiRequest(`/api/insurance/${productId}`);
  if (!res.ok) throw new Error("Failed to load insurance product");
  return res.json();
}
