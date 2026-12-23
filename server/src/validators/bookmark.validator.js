import {
    body,
    query,
    param,
    validationResult
} from "express-validator";

// HANDLE VALIDATION ERRORS
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: errors.array().map((error) => ({
                field: error.path,
                message: error.msg
            })),
            data: null
        });
    }

    next();
};

// VALIDATE URL
const validateUrl = (value) => {
    try {
        const parsedUrl = new URL(value);

        return (
            ["http:", "https:"].includes(parsedUrl.protocol) &&
            Boolean(parsedUrl.hostname)
        );
    } catch {
        return false;
    }
};

// VALIDATE COLLECTION ID
const validateCollectionId = (value) => {
    return (
        value === null ||
        value === "" ||
        /^[a-f\d]{24}$/i.test(value)
    );
};

// CREATE BOOKMARK
export const validateCreateBookmark = [
    body("title")
        .optional()
        .isString()
        .trim()
        .isLength({ min: 1, max: 200 })
        .withMessage("Title must contain between 1 and 200 characters"),

    body("url")
        .isString()
        .trim()
        .notEmpty()
        .isLength({ max: 2048 })
        .custom(validateUrl)
        .withMessage("A valid HTTP or HTTPS URL is required"),

    body("description")
        .optional()
        .isString()
        .trim()
        .isLength({ max: 2000 })
        .withMessage("Description cannot exceed 2000 characters"),

    body("collection")
        .optional({ nullable: true })
        .custom(validateCollectionId)
        .withMessage("Invalid collection ID"),

    body("tags")
        .optional()
        .isArray({ max: 20 })
        .withMessage("Tags must be an array containing at most 20 IDs"),

    body("tags.*")
        .isMongoId()
        .withMessage("Each tag must be a valid MongoDB ID"),

    body()
        .custom((value) => {
            const allowedFields = [
                "title",
                "url",
                "description",
                "collection",
                "tags"
            ];

            return Object.keys(value).every((key) =>
                allowedFields.includes(key)
            );
        })
        .withMessage("Request contains unsupported fields"),

    handleValidationErrors
];

// UPDATE BOOKMARK
export const validateUpdateBookmark = [
    param("id")
        .isMongoId()
        .withMessage("Invalid bookmark ID"),

    body()
        .custom((value) => {
            const allowedFields = [
                "title",
                "url",
                "description",
                "collection",
                "tags"
            ];

            return (
                value &&
                typeof value === "object" &&
                !Array.isArray(value) &&
                Object.keys(value).length > 0 &&
                Object.keys(value).every((key) =>
                    allowedFields.includes(key)
                )
            );
        })
        .withMessage("Provide at least one valid field to update"),

    body("title")
        .optional()
        .isString()
        .trim()
        .isLength({ min: 1, max: 200 })
        .withMessage("Title must contain between 1 and 200 characters"),

    body("url")
        .optional()
        .isString()
        .trim()
        .notEmpty()
        .isLength({ max: 2048 })
        .custom(validateUrl)
        .withMessage("A valid HTTP or HTTPS URL is required"),

    body("description")
        .optional()
        .isString()
        .trim()
        .isLength({ max: 2000 })
        .withMessage("Description cannot exceed 2000 characters"),

    body("collection")
        .optional({ nullable: true })
        .custom(validateCollectionId)
        .withMessage("Invalid collection ID"),

    body("tags")
        .optional()
        .isArray({ max: 20 })
        .withMessage("Tags must be an array containing at most 20 IDs"),

    body("tags.*")
        .isMongoId()
        .withMessage("Each tag must be a valid MongoDB ID"),

    handleValidationErrors
];

// VALIDATE BOOKMARK ID
export const validateBookmarkId = [
    param("id")
        .isMongoId()
        .withMessage("Invalid bookmark ID"),

    handleValidationErrors
];

// VALIDATE BOOKMARK QUERY
export const validateBookmarkQuery = [
    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be a positive integer"),

    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("Limit must be between 1 and 100"),

    query("readingStatus")
        .optional()
        .isIn(["Unread", "Reading", "Completed"])
        .withMessage("Invalid reading status"),

    query("favorite")
        .optional()
        .isIn(["true", "false"])
        .withMessage("Favorite must be true or false"),

    query("archived")
        .optional()
        .isIn(["true", "false"])
        .withMessage("Archived must be true or false"),

    query("sortBy")
        .optional()
        .isIn(["createdAt", "updatedAt", "title"])
        .withMessage("Invalid sort field"),

    query("order")
        .optional()
        .isIn(["asc", "desc"])
        .withMessage("Order must be asc or desc"),

    query("search")
        .optional()
        .isString()
        .trim()
        .isLength({ max: 100 })
        .withMessage("Search cannot exceed 100 characters"),

    query("tag")
        .optional()
        .isMongoId()
        .withMessage("Invalid tag ID"),

    query("collection")
        .optional()
        .isMongoId()
        .withMessage("Invalid collection ID"),

    handleValidationErrors
];

// VALIDATE READING STATUS
export const validateReadingStatus = [
    param("id")
        .isMongoId()
        .withMessage("Invalid bookmark ID"),

    body("readingStatus")
        .isIn(["Unread", "Reading", "Completed"])
        .withMessage("Invalid reading status"),

    handleValidationErrors
];

// VALIDATE BOOLEAN STATUS
export const validateBookmarkStatus = [
    param("id")
        .isMongoId()
        .withMessage("Invalid bookmark ID"),

    handleValidationErrors
];

export const metadataPreviewValidator = [
    body("url")
        .isString()
        .trim()
        .notEmpty()
        .isLength({ max: 2048 })
        .custom(validateUrl)
        .withMessage("A valid HTTP or HTTPS URL is required"),

    handleValidationErrors
];

export const getBookmarksValidator = [
  query("search")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Search cannot exceed 100 characters"),

  query("collection")
    .optional()
    .isMongoId()
    .withMessage("Invalid collection ID"),

  query("tag")
    .optional()
    .isMongoId()
    .withMessage("Invalid tag ID"),

  query("isFavorite")
    .optional()
    .isBoolean()
    .withMessage("isFavorite must be true or false"),

  query("isArchived")
    .optional()
    .isBoolean()
    .withMessage("isArchived must be true or false"),

  query("readingStatus")
    .optional()
    .isIn(["Unread", "Reading", "Completed"])
    .withMessage("Invalid reading status"),

  query("sortBy")
    .optional()
    .isIn(["createdAt", "updatedAt", "title", "domain"])
    .withMessage("Invalid sorting field"),

  query("order")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage("Order must be asc or desc"),

  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be at least 1"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),
];