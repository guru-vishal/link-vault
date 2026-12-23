
import api from "./api";

export const getDashboardOverview = async () => {
  const response = await api.get("/dashboard/overview");
  return response.data.data.statistics;
};

export const getReadingStatus = async () => {
  const response = await api.get("/dashboard/reading-status");
  return response.data.data.distribution;
};

export const getBookmarkActivity = async (days = 30) => {
  const response = await api.get("/dashboard/activity", {
    params: { days },
  });

  return response.data.data.activity;
};

export const getTopTags = async (limit = 5) => {
  const response = await api.get("/dashboard/top-tags", {
    params: { limit },
  });

  return response.data.data.tags;
};

export const getTopCollections = async (limit = 5) => {
  const response = await api.get("/dashboard/top-collections", {
    params: { limit },
  });

  return response.data.data.collections;
};
