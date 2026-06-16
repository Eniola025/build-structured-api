require('dotenv').config()
const express = require('express')
const itemsRouter = require('./routes/items')
const { errorHandler, notFound } = require('./middleware/errorHandler')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ success: true, message: 'Structured API is running' })
})

app.use('/items', itemsRouter)

// 404 for unmatched routes
app.use(notFound)

// Central error handler — must be registered LAST
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
