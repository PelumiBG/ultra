export default function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  console.error(err.stack);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    data: err.data || null,
  });
}