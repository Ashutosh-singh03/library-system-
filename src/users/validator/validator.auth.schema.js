import joi from 'joi';

export const registerSchema=joi.object({
    name:joi.string().required(),
    email:joi.string().email().required(),
    username:joi.string().required(),
    password: joi.string()
  .min(8)
  .pattern(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/
  )
  .required()
  .messages({
    "string.pattern.base":
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    "string.min":
      "Password must be at least 8 characters long",
    "string.empty":
      "Password is required"
  }),
    role:joi.string().valid("user","admin").optional()
})

export const loginSchema=joi.object({
    email:joi.string().email().required(),
    password:joi.string().required()
})