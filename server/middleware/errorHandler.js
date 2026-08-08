// Catches anything that falls through to next(err), and any thrown error in an
// async route (via express-async wrapping isn't used here, so keep controllers
// using try/catch as they already do). Ensures we never leak a stack trace to the client.
function errorHandler(err, req, res, next) {
  console.error("[unhandled error]", err);
  res.status(500).json({ message: "Something went wrong on our end. Please try again." });
}

module.exports = errorHandler;
