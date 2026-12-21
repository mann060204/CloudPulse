export function notFound(request, response) {
  response.status(404).json({
    success: false,
    error: 'Not found',
    path: request.originalUrl,
  })
}
