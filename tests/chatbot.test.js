const { getResponse, tokenize } = require('../chatbot/chatbotService');

describe('Chatbot Service', () => {
  describe('tokenize', () => {
    it('should tokenize input correctly', () => {
      const tokens = tokenize('Hello, how are you?');
      expect(tokens).toEqual(['hello', 'how', 'are', 'you']);
    });

    it('should handle empty input', () => {
      expect(tokenize('')).toEqual([]);
    });
  });

  describe('FAQ Responses', () => {
    it('should respond to greeting', () => {
      const result = getResponse('hello');
      expect(result.intent).toBe('greeting');
      expect(result.response).toBeTruthy();
    });

    it('should respond to timing questions', () => {
      const result = getResponse('what are the opening hours?');
      expect(result.intent).toBe('timings');
      expect(result.response).toBeTruthy();
    });

    it('should respond to ticket price questions', () => {
      const result = getResponse('how much does a ticket cost?');
      expect(result.intent).toBe('ticket_price');
      expect(result.response).toBeTruthy();
    });

    it('should respond to booking steps questions', () => {
      const result = getResponse('how do I book tickets?');
      expect(result.intent).toBe('booking_steps');
      expect(result.response).toBeTruthy();
    });

    it('should respond to cancellation questions', () => {
      const result = getResponse('how to cancel my booking');
      expect(result.intent).toBe('cancellation');
      expect(result.response).toBeTruthy();
    });

    it('should respond to payment method questions', () => {
      const result = getResponse('what payment methods do you accept?');
      expect(result.intent).toBe('payment');
      expect(result.response).toBeTruthy();
    });

    it('should respond to slot availability questions', () => {
      const result = getResponse('are there any available slots?');
      expect(result.intent).toBe('slot_availability');
      expect(result.response).toBeTruthy();
    });
  });

  describe('Fallback Response', () => {
    it('should return fallback for unknown queries', () => {
      const result = getResponse('xyzabc random gibberish 12345');
      expect(result.intent).toBe('unknown');
      expect(result.response).toBeTruthy();
    });

    it('should return fallback for very short unknown input', () => {
      const result = getResponse('zzz');
      expect(result.intent).toBe('unknown');
      expect(result.response).toBeTruthy();
    });
  });
});
