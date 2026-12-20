const categoryModel = require('../models/categoryModel');
const categoryValidator = require('../validators/categoryValidator');
const { validationResult } = require('../middleware/validation');
const { sendSuccess, sendError } = require('../utils/http');
const asyncHandler = require('../utils/asyncHandler');

const list = asyncHandler(async (req, res) => {
  const categories = await categoryModel.list();
  return sendSuccess(res, 200, 'Categories retrieved.', categories);
});

const getById = asyncHandler(async (req, res) => {
  const category = await categoryModel.findById(req.params.id);
  if (!category) return sendError(res, 404, 'Category not found.');
  return sendSuccess(res, 200, 'Category retrieved.', category);
});

const create = asyncHandler(async (req, res) => {
  const result = categoryValidator.validateCategory(req.body);
  if (!result.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: result.errors
    });
  }

  const category = await categoryModel.create(req.body);
  return sendSuccess(res, 201, 'Category created.', category);
});

const update = asyncHandler(async (req, res) => {
  const result = categoryValidator.validateCategory(req.body);
  if (!result.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: result.errors
    });
  }

  const category = await categoryModel.update(req.params.id, req.body);
  if (!category) return sendError(res, 404, 'Category not found.');
  return sendSuccess(res, 200, 'Category updated.', category);
});

const remove = asyncHandler(async (req, res) => {
  const deleted = await categoryModel.remove(req.params.id);
  if (!deleted) return sendError(res, 404, 'Category not found.');
  return sendSuccess(res, 200, 'Category deleted.');
});

module.exports = { list, getById, create, update, remove, validationResult };
