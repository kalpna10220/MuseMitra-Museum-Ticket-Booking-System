/**
 * Mock payment gateway service
 * Simulates payment processing with a 90% success rate
 */
const processPayment = async ({ amount, method = 'card' }) => {
  // Simulate network delay (200-800ms)
  await new Promise((resolve) =>
    setTimeout(resolve, 200 + Math.random() * 600)
  );

  // 90% success rate
  const isSuccess = Math.random() < 0.9;

  return {
    success: isSuccess,
    status: isSuccess ? 'success' : 'failed',
    message: isSuccess
      ? 'Payment processed successfully'
      : 'Payment declined. Please try again.',
    amount,
    method,
  };
};

module.exports = { processPayment };
