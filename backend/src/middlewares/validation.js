const { body, validationResult } = require("express-validator");

// Check validation errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation Failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next()
};

const validateRegister = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
    validate
]

const validateLogin = [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
    validate
]

const validateGig = [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('budget').isNumeric().withMessage('Budget must be a number').custom(value => value > 0).withMessage('Budget should be greater than 0'),
    validate
]

const validateBid = [
    body('gigId').isMongoId().withMessage('Invalid Gig Id') ,
    body('message').notEmpty().withMessage('Message is required'),
    body('price').isNumeric().withMessage('Price must be a number').custom(value => value > 0).withMessage('Price should be greater than 0'),
    validate
]

module.exports = {
    validateRegister,
    validateLogin,
    validateGig,
    validateBid
}