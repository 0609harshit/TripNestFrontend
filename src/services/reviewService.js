import API from "./api";

export const createReview = async (listingId, reviewData) => {
  const response = await API.post(`/listings/${listingId}/reviews`, reviewData);
  return response.data;
};

export const deleteReview = async (listingId, reviewId) => {
  const response = await API.delete(`/listings/${listingId}/reviews/${reviewId}`);
  return response.data;
};
