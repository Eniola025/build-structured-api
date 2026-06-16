// Higher-order function: receives a schema, returns middleware.
// One validator works for any schema passed into it.
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,   // collect ALL errors, not just the first
      stripUnknown: true,  // drop fields not defined in the schema
    })

    if (error) {
      const details = error.details.map((d) => ({
        field: d.path.join('.'),
        message: d.message,
      }))
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details,
      })
    }

    req.body = value // use the validated (and defaulted) data
    next()
  }
}

module.exports = validate
