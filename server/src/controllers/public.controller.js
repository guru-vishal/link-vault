import {
  getPublicCollectionByShareId,
  listPublicCollections,
} from "../services/publicCollection.service.js";

export const getPublicCollections = async (req, res, next) => {
  try {
    const result = await listPublicCollections({
      search: req.query.search,
      page: req.query.page,
      limit: req.query.limit,
    });

    res.set("Cache-Control", "no-store");

    return res.status(200).json({
      success: true,
      message: "Public collections retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getPublicCollection = async (req, res, next) => {
  try {
    const collection = await getPublicCollectionByShareId(
      req.params.shareId
    );

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: "Collection not found or not publicly available",
        data: null,
      });
    }

    res.set("Cache-Control", "no-store");

    return res.status(200).json({
      success: true,
      message: "Public collection retrieved successfully",
      data: {
        collection,
      },
    });
  } catch (error) {
    next(error);
  }
};
