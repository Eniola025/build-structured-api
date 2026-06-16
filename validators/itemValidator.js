const Joi = require('joi')

const createItemSchema = Joi.object({
  name: Joi.string().min(2).max(100).required().messages({
    'string.empty': 'Name is required',
    'string.min': 'Name must be at least 2 characters',
    'any.required': 'Name is required',
  }),
  price: Joi.number().positive().required().messages({
    'number.base': 'Price must be a number',
    'number.positive': 'Price must be positive',
    'any.required': 'Price is required',
  }),
  category: Joi.string().valid('electronics', 'groceries', 'clothing', 'other').default('other'),
  inStock: Joi.boolean().default(true),
})

const updateItemSchema = Joi.object({
  name: Joi.string().min(2).max(100),
  price: Joi.number().positive(),
  category: Joi.string().valid('electronics', 'groceries', 'clothing', 'other'),
  inStock: Joi.boolean(),
}).min(1).messages({
  'object.min': 'At least one field must be provided to update',
})

module.exports = { createItemSchema, updateItemSchema }
