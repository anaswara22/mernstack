const { check } = require('express-validator');

exports.validateBook = [
  check('title')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Title is required'),
  check('author')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Author is required'),
  check('genre')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Genre is required'),
  check('price')
    .isNumeric()
    .withMessage('Price must be a number')
    .custom(value => value >= 0)
    .withMessage('Price cannot be negative'),
  check('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),
  check('publishedYear')
    .optional()
    .isInt()
    .withMessage('Published year must be a valid year')
];