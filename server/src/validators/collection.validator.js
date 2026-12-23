import {
    body,
    param,
    validationResult
} from "express-validator";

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

export const validateCreateCollection = [
    body("name")
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage("Name must contain between 1 and 100 characters"),

    body("description")
        .optional()
        .isString()
        .trim()
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters"),

    handleValidationErrors
];

export const validateUpdateCollection = [
    param("id")
        .isMongoId()
        .withMessage("Invalid collection ID"),

    body()
        .custom((value) => {
            const allowedFields = ["name", "description"];

            return (
                value &&
                Object.keys(value).length > 0 &&
                Object.keys(value).every((key) =>
                    allowedFields.includes(key)
                )
            );
        })
        .withMessage("Provide valid collection fields to update"),

    body("name")
        .optional()
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage("Name must contain between 1 and 100 characters"),

    body("description")
        .optional()
        .isString()
        .trim()
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters"),

    handleValidationErrors
];

export const validateCollectionId = [
    param("id")
        .isMongoId()
        .withMessage("Invalid collection ID"),

    handleValidationErrors
];

export const validateVisibility = [
    param("id")
        .isMongoId()
        .withMessage("Invalid collection ID"),

    body("visibility")
        .isIn(["private", "public"])
        .withMessage("Visibility must be private or public"),

    handleValidationErrors
];