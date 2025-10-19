// Enrollment Number: 1234157173
// Name: Rishita Sadhwani
// Course: IFT 554 – Module 5 Lab 1
// Due Date: October 19, 2025
// Description: Custom logger middleware.

module.exports = function logger(req, res, next) {
  const start = Date.now();
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`→ ${res.statusCode} in ${ms}ms`);
  });
  next();
};
