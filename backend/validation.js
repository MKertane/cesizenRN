const { body, validationResult } = require('express-validator');

const registerValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password')
    .isLength({ min: 8 }).withMessage('Password min 8 chars')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/).withMessage('Need lowercase, uppercase, and number'),
  body('confirmPassword').custom((v, { req }) => v === req.body.password).withMessage('Passwords mismatch')
];

const loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 1 })
];

const forgotValidation = [
  body('email').isEmail().normalizeEmail()
];

const resetValidation = [
  body('token').isString().isLength({ min: 10 }),
  body('password')
    .isLength({ min: 8 }).withMessage('Password min 8 chars')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/).withMessage('Need lowercase, uppercase, and number')
];

function handleValidationErrors(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors: result.array() });
  }
  return next();
}

module.exports = {
  registerValidation,
  loginValidation,
  forgotValidation,
  resetValidation,
  handleValidationErrors
};
