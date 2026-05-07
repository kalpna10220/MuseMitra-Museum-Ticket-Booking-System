# Testing Documentation

The project includes a robust test suite using Jest and Supertest to ensure reliability and prevent regressions.

## Test Environment
- **Test Database**: A separate MongoDB instance (`musemitra_test`) is used during testing to prevent data corruption in development.
- **Environment Management**: `NODE_ENV` is set to `test`, which disables live server listening and allows Supertest to manage the application life cycle.

## Test Suites
1. **Auth (`tests/auth.test.js`)**: Covers registration, login, duplicate email detection, and password validation.
2. **Booking (`tests/booking.test.js`)**: Covers slot availability checks, booking creation, cancellation, and duplicate booking prevention.
3. **Payment (`tests/payment.test.js`)**: Covers the simulation of successful and failed payments, specifically testing the **rollback logic** for slot capacity.
4. **Chatbot (`tests/chatbot.test.js`)**: Covers tokenization, pattern matching accuracy, and fallback behavior.

## Running Tests
Run all tests from the backend directory:
```bash
npm test
```
The test suite is configured with `--forceExit --detectOpenHandles` to ensure clean execution and termination.
