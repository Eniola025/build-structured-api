const express = require('express')
const router = express.Router()

const validate = require('../middleware/validate')
const catchErrors = require('../middleware/catchErrors')
const { createItemSchema, updateItemSchema } = require('../validators/itemValidator')
const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/itemController')

router.get('/', getItems)
router.get('/:id', catchErrors(getItemById))
router.post('/', validate(createItemSchema), createItem)
router.put('/:id', validate(updateItemSchema), catchErrors(updateItem))
router.delete('/:id', catchErrors(deleteItem))

module.exports = router
