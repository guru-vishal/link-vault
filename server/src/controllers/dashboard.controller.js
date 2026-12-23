import {
  getOverview,
  getReadingStatusDistribution,
  getBookmarkActivity,
  getTopTags,
  getTopCollections,
} from "../services/dashboard.service.js";

export const overview = async (req, res, next) => {
  try {
    const statistics = await getOverview(req.user._id);

    return res.status(200).json({
      success: true,
      message: "Dashboard overview retrieved successfully",
      data: { statistics },
    });
  } catch (error) {
    next(error);
  }
};

export const readingStatus = async (req, res, next) => {
  try {
    const distribution = await getReadingStatusDistribution(
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Reading status retrieved successfully",
      data: { distribution },
    });
  } catch (error) {
    next(error);
  }
};

export const activity = async (req, res, next) => {
  try {
    const days = Number(req.query.days) || 30;

    if (!Number.isInteger(days) || days < 7 || days > 90) {
      return res.status(400).json({
        success: false,
        message: "Days must be an integer between 7 and 90",
      });
    }

    const results = await getBookmarkActivity(req.user._id, days);

    return res.status(200).json({
      success: true,
      message: "Bookmark activity retrieved successfully",
      data: {
        days,
        activity: results,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const topTags = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 5;

    if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
      return res.status(400).json({
        success: false,
        message: "Limit must be an integer between 1 and 10",
      });
    }

    const tags = await getTopTags(req.user._id, limit);

    return res.status(200).json({
      success: true,
      message: "Top tags retrieved successfully",
      data: { tags },
    });
  } catch (error) {
    next(error);
  }
};

export const topCollections = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 5;

    if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
      return res.status(400).json({
        success: false,
        message: "Limit must be an integer between 1 and 10",
      });
    }

    const collections = await getTopCollections(
      req.user._id,
      limit
    );

    return res.status(200).json({
      success: true,
      message: "Top collections retrieved successfully",
      data: { collections },
    });
  } catch (error) {
    next(error);
  }
};