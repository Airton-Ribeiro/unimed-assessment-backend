expect.extend({
  toHaveBeenCalledBefore(received: jest.Mock, expected: jest.Mock) {
    const receivedCalls = received.mock.invocationCallOrder;
    const expectedCalls = expected.mock.invocationCallOrder;

    if (receivedCalls.length === 0) {
      return {
        pass: false,
        message: () => `Expected mock function to have been called`,
      };
    }

    if (expectedCalls.length === 0) {
      return {
        pass: false,
        message: () => `Expected comparison mock function to have been called`,
      };
    }

    const pass = receivedCalls[0] < expectedCalls[0];

    return {
      pass,
      message: () =>
        pass
          ? `Expected ${received.getMockName()} not to have been called before ${expected.getMockName()}`
          : `Expected ${received.getMockName()} to have been called before ${expected.getMockName()}`,
    };
  },
});
