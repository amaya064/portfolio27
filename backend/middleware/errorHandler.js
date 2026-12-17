// One place that turns errors into clear JSON messages for the frontends.
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id or value" });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "This item already exists" });
  }
  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({ message: "Request body is not valid JSON" });
  }
  if (err.name === "MulterError") {
    const message = err.code === "LIMIT_FILE_SIZE" ? "Image must be 5 MB or smaller" : err.message;
    return res.status(400).json({ message });
  }
  if (err.message && err.message.startsWith("Only JPG")) {
    return res.status(400).json({ message: err.message });
  }

  console.error(err);
  return res.status(err.status || 500).json({ message: err.message || "Something went wrong on the server" });
}

module.exports = errorHandler;
