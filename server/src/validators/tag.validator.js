import { body, param } from "express-validator";

export const createTagValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Tag name is required")
    .isLength({ max: 40 })
    .withMessage("Tag name cannot exceed 40 characters"),

  body("color")
    .optional()
    .matches(/^#(?:[0-9a-fA-F]{3}){1,2}$/)
    .withMessage("Color must be a valid hex color"),
];

export const updateTagValidator = [
  param("id").isMongoId().withMessage("Invalid tag ID"),

  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Tag name cannot be empty")
    .isLength({ max: 40 })
    .withMessage("Tag name cannot exceed 40 characters"),

  body("color")
    .optional()
    .matches(/^#(?:[0-9a-fA-F]{3}){1,2}$/)
    .withMessage("Color must be a valid hex color"),

  body().custom((value) => {
    if (
      !Object.prototype.hasOwnProperty.call(value, "name") &&
      !Object.prototype.hasOwnProperty.call(value, "color")
    ) {
      throw new Error("At least one field is required");
    }

    return true;
  }),
];

export const tagIdValidator = [
  param("id").isMongoId().withMessage("Invalid tag ID"),
];