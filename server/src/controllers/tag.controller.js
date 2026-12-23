import {
  createTag,
  getTags,
  getTagById,
  updateTag,
  deleteTag,
} from "../services/tag.service.js";

export const create = async (req, res, next) => {
  try {
    const tag = await createTag(req.user._id, req.body);

    return res.status(201).json({
      success: true,
      message: "Tag created successfully",
      data: { tag },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A tag with this name already exists",
      });
    }

    next(error);
  }
};

export const getAll = async (req, res, next) => {
  try {
    const tags = await getTags(req.user._id);

    return res.status(200).json({
      success: true,
      message: "Tags retrieved successfully",
      data: { tags },
    });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const tag = await getTagById(req.user._id, req.params.id);

    if (!tag) {
      return res.status(404).json({
        success: false,
        message: "Tag not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Tag retrieved successfully",
      data: { tag },
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const tag = await updateTag(
      req.user._id,
      req.params.id,
      req.body
    );

    if (!tag) {
      return res.status(404).json({
        success: false,
        message: "Tag not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Tag updated successfully",
      data: { tag },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A tag with this name already exists",
      });
    }

    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    const tag = await deleteTag(req.user._id, req.params.id);

    if (!tag) {
      return res.status(404).json({
        success: false,
        message: "Tag not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Tag deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};