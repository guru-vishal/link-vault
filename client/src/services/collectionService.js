import api from "./api";

export const getCollections = async () => {
  const response = await api.get("/collections");
  return response.data.data;
};

export const getCollection = async (id) => {
  const response = await api.get(`/collections/${id}`);
  return response.data.data;
};

export const createCollection = async (collectionData) => {
  const response = await api.post("/collections", collectionData);
  return response.data.data;
};

export const updateCollection = async (id, collectionData) => {
  const response = await api.put(`/collections/${id}`, collectionData);
  return response.data.data;
};

export const deleteCollection = async (id) => {
  const response = await api.delete(`/collections/${id}`);
  return response.data.data;
};

export const updateCollectionVisibility = async (id, visibility) => {
  const response = await api.patch(`/collections/${id}/visibility`, {
    visibility,
  });

  return response.data.data;
};

export const getPublicCollections = async (params = {}) => {
  const response = await api.get("/public/collections", { params });
  return response.data.data;
};