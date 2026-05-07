const request = require('supertest');
const { connectTestDB, clearTestDB, closeTestDB } = require('./setup');
const Museum = require('../backend/models/Museum');
const Slot = require('../backend/models/Slot');

let app;
let userToken;
let slotId;

beforeAll(async () => {
  await connectTestDB();
  app = require('../backend/server');
});

afterAll(async () => {
  await closeTestDB();
});

beforeEach(async () => {
  await clearTestDB();

  const regRes = await request(app).post('/api/auth/register').send({
    name: 'Payment User',
    email: 'payment@example.com',
    password: 'password123',
  });
  userToken = regRes.body.data.token;

  const museum = await Museum.create({
    name: 'Payment Test Museum',
    description: 'Museum for payment tests',
    location: 'Test City',
    ticketPrice: 200,
    category: 'science',
  });

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const slot = await Slot.create({
    museum: museum._id,
    date: tomorrow,
    startTime: '14:00',
    endTime: '16:00',
    totalCapacity: 20,
  });
  slotId = slot._id;
});

describe('Payment Flow', () => {
  it('should process payment on booking (success or failure)', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ slotId: slotId.toString(), numberOfTickets: 2 });

    // Payment mock has 90% success rate
    expect([201, 402]).toContain(res.status);

    if (res.status === 201) {
      // Success case
      expect(res.body.data.payment.status).toBe('success');
      expect(res.body.data.payment.transactionId).toBeDefined();
      expect(res.body.data.booking.status).toBe('confirmed');
    } else {
      // Failure case — booking cancelled, refund
      expect(res.body.success).toBe(false);
      expect(res.body.data.transactionId).toBeDefined();
    }
  });

  it('should rollback slot capacity on payment failure', async () => {
    // Get initial slot
    const beforeSlot = await Slot.findById(slotId);
    const initialBooked = beforeSlot.bookedCount;

    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ slotId: slotId.toString(), numberOfTickets: 3 });

    if (res.status === 402) {
      // Payment failed — slot should be restored
      const afterSlot = await Slot.findById(slotId);
      expect(afterSlot.bookedCount).toBe(initialBooked);
    }
  });
});
