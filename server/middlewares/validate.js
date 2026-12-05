// server/middlewares/validate.js

// Provides reusable Zod body validation and ObjectId route-param validation for Express.
// Bad input returns 400 with field-level errors instead of reaching controllers or Mongoose.

const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;

export default function validate(schema) {
  return (req, res, next) => {
    // Express 5 leaves req.body undefined when no JSON body is sent.
    const result = schema.safeParse(req.body ?? {});

    if (result.success) {
      req.body = result.data;
      return next();
    }

    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join(".") || "body",
      message: issue.message,
    }));

    return res.status(400).json({
      message: errors[0]?.message || "Invalid request data.",
      errors,
    });
  };
}

// Use with router.param("id", validateObjectIdParam) so malformed ids return 400, not a 500 CastError.
export function validateObjectIdParam(req, res, next, value, name) {
  if (typeof value === "string" && OBJECT_ID_REGEX.test(value)) {
    return next();
  }

  return res.status(400).json({
    message: "Invalid record id.",
    errors: [{ field: name || "id", message: "Invalid record id." }],
  });
}
