import api from "./api";

export const getBookmarks = async (params = {}) => {
  const response = await api.get("/bookmarks", { params });
  return response.data.data;
};

export const getBookmark = async (id) => {
  const response = await api.get(`/bookmarks/${id}`);
  return response.data.data;
};

export const createBookmark = async (bookmarkData) => {
  const response = await api.post("/bookmarks", bookmarkData);
  return response.data.data;
};

export const updateBookmark = async (id, bookmarkData) => {
  const response = await api.put(`/bookmarks/${id}`, bookmarkData);
  return response.data.data;
};

export const deleteBookmark = async (id) => {
  const response = await api.delete(`/bookmarks/${id}`);
  return response.data.data;
};

export const toggleFavorite = async (id) => {
  const response = await api.patch(`/bookmarks/${id}/favorite`);
  return response.data.data;
};

export const toggleArchive = async (id) => {
  const response = await api.patch(`/bookmarks/${id}/archive`);
  return response.data.data;
};

export const changeReadingStatus = async (id, readingStatus) => {
  const response = await api.patch(`/bookmarks/${id}/reading-status`, {
    readingStatus,
  });

  return response.data.data;
};