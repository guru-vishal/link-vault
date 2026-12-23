import {
  createCollection,
  getCollections,
  getCollectionById,
  updateCollection,
  deleteCollection,
  updateCollectionVisibility,
} from "../services/collection.service.js";

export const create = async (req, res, next) => {
  try {
    const collection = await createCollection(req.user._id, req.body);

    return res.status(201).json({
      success: true,
      message: "Collection created successfully",
      data: { collection },
    });
  } catch (error) {
    if (error.code === 11000) {
      console.error("Duplicate key error:", {
        message: error.message,
        keyPattern: error.keyPattern,
        keyValue: error.keyValue,
      });
      return res.status(409).json({
        success: false,
        message: "A collection with this name already exists",
        data: null,
      });
    }

    next(error);
  }
};

export const getAll = async (req, res, next) => {
  try {
    const collections = await getCollections(req.user._id);

    return res.status(200).json({
      success: true,
      message: "Collections retrieved successfully",
      data: { collections },
    });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const collection = await getCollectionById(req.user._id, req.params.id);

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: "Collection not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Collection retrieved successfully",
      data: { collection },
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const collection = await updateCollection(
      req.user._id,
      req.params.id,
      req.body,
    );

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: "Collection not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Collection updated successfully",
      data: { collection },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A collection with this name already exists",
        data: null,
      });
    }

    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    const collection = await deleteCollection(req.user._id, req.params.id);

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: "Collection not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Collection deleted. Its bookmarks were preserved.",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export const changeVisibility = async (req, res, next) => {
  try {
    const collection = await updateCollectionVisibility(
      req.user._id,
      req.params.id,
      req.body.visibility,
    );

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: "Collection not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: `Collection is now ${collection.visibility}`,
      data: { collection },
    });
  } catch (error) {
    next(error);
  }
};
