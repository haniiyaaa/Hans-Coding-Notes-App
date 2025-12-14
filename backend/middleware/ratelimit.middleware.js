const requestCounts = {};

export const rateLimiter = (req, res, next) => {
  const ip = req.ip;

  requestCounts[ip] = (requestCounts[ip] || 0) + 1;

  if (requestCounts[ip] > 100) {
    return res.status(429).json({ message: "Too many requests" });
  }

  setTimeout(() => {
    requestCounts[ip]--;
  }, 60 * 1000);

  next();
};
