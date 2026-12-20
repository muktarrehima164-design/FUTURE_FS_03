const menuItemModel = require('../models/menuItemModel');
const menuItemValidator = require('../validators/menuItemValidator');
const { sendSuccess, sendError } = require('../utils/http');
const asyncHandler = require('../utils/asyncHandler');

function invalid(res, errors) {
  return res.status(400).json({
    success: false,
    message: 'Validation failed.',
    errors
  });
}

const list = asyncHandler(async (req, res) => {
  const items = await menuItemModel.list({
    categoryId: req.query.categoryId,
    available: req.query.available,
    search: req.query.search
  });
  return sendSuccess(res, 200, 'Menu items retrieved.', items);
});

const getById = asyncHandler(async (req, res) => {
  const item = await menuItemModel.findById(req.params.id);
  if (!item) return sendError(res, 404, 'Menu item not found.');
  return sendSuccess(res, 200, 'Menu item retrieved.', item);
});

const create = asyncHandler(async (req, res) => {
  const result = menuItemValidator.validateMenuItem(req.body);
  if (!result.isValid) return invalid(res, result.errors);

  const item = await menuItemModel.create(req.body);
  return sendSuccess(res, 201, 'Menu item created.', item);
});

const update = asyncHandler(async (req, res) => {
  const result = menuItemValidator.validateMenuItem(req.body);
  if (!result.isValid) return invalid(res, result.errors);

  const item = await menuItemModel.update(req.params.id, req.body);
  if (!item) return sendError(res, 404, 'Menu item not found.');
  return sendSuccess(res, 200, 'Menu item updated.', item);
});

const remove = asyncHandler(async (req, res) => {
  const deleted = await menuItemModel.remove(req.params.id);
  if (!deleted) return sendError(res, 404, 'Menu item not found.');
  return sendSuccess(res, 200, 'Menu item deleted.');
});

module.exports = { list, getById, create, update, remove };
