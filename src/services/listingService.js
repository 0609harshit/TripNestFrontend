import API from "./api";

export const fetchAllListings = async (params = {}) => {
  const response = await API.get("/listings", { params });
  return response.data;
};

export const fetchListingById = async (id) => {
  const response = await API.get(`/listings/${id}`);
  return response.data;
};

export const createListing = async (listingData) => {
  const isFormData = listingData instanceof FormData;
  const config = isFormData
    ? { headers: { "Content-Type": "multipart/form-data" } }
    : {};
  const response = await API.post("/listings", listingData, config);
  return response.data;
};

export const updateListing = async (id, listingData) => {
  const isFormData = listingData instanceof FormData;
  const config = isFormData
    ? { headers: { "Content-Type": "multipart/form-data" } }
    : {};
  const response = await API.patch(`/listings/${id}`, listingData, config);
  return response.data;
};

export const deleteListing = async (id) => {
  const response = await API.delete(`/listings/${id}`);
  return response.data;
};
