import { body, validationResult } from "express-validator";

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

export const validateRegister = [
    body("name")
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage("Name must contain between 2 and 50 characters"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .normalizeEmail(),

    body("password")
        .isString()
        .isLength({ min: 8, max: 128 })
        .withMessage("Password must contain between 8 and 128 characters"),

    handleValidationErrors
];

export const validateLogin = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .normalizeEmail(),

    body("password")
        .isString()
        .notEmpty()
        .withMessage("Password is required"),

    handleValidationErrors
];