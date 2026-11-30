const { z } = require("zod")
const { objectIdSchema } = require("../utils/objectIdSchema")


const createOrderSchema = z.object({
  packageID: objectIdSchema,
  requirements: z.string().trim().max(2500).optional()
}).strict()

module.exports = { createOrderSchema }