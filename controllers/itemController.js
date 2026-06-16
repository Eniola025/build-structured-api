// In-memory store
let items = [
  { id: 1, name: 'Laptop', price: 999.99, category: 'electronics', inStock: true },
  { id: 2, name: 'Rice 5kg', price: 12.5, category: 'groceries', inStock: true },
]
let nextId = 3

// Controllers assume data is already validated by middleware.

const getItems = (req, res) => {
  res.status(200).json({ success: true, count: items.length, data: items })
}

const getItemById = (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id))
  if (!item) {
    const err = new Error('Item not found')
    err.statusCode = 404
    throw err
  }
  res.status(200).json({ success: true, data: item })
}

const createItem = (req, res) => {
  const newItem = { id: nextId++, ...req.body }
  items.push(newItem)
  res.status(201).json({ success: true, data: newItem })
}

const updateItem = (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id))
  if (!item) {
    const err = new Error('Item not found')
    err.statusCode = 404
    throw err
  }
  Object.assign(item, req.body)
  res.status(200).json({ success: true, data: item })
}

const deleteItem = (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id))
  if (index === -1) {
    const err = new Error('Item not found')
    err.statusCode = 404
    throw err
  }
  const deleted = items.splice(index, 1)[0]
  res.status(200).json({ success: true, data: deleted })
}

module.exports = { getItems, getItemById, createItem, updateItem, deleteItem }
