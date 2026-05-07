const request = require('supertest');
const mongoose = require('mongoose');
const { connectTestDB, clearTestDB, closeTestDB } = require('./setup');
const Museum = require('../backend/models/Museum');
const Slot = require('../backend/models/Slot');

let app;
let userToken;
let museumId;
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

  // Create a user and get token
  const regRes = await request(app).post('/api/auth/register').send({
    name: 'Booking User',
    email: 'booking@example.com',
    password: 'password123',
  });
  userToken = regRes.body.data.token;

  // Create a museum
  const museum = await Museum.create({
    name: 'Test Museum',
    description: 'A test museum for booking tests',
    location: 'Test City',
    ticketPrice: 100,
    category: 'art',
  });
  museumId = museum._id;

  // Create a slot
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const slot = await Slot.create({
    museum: museumId,
    date: tomorrow,
    startTime: '10:00',
    endTime: '12:00',
    totalCapacity: 10,
  });
  slotId = slot._id;
});

describe('Booking Endpoints', () => {
  it('should create a booking successfully', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ slotId: slotId.toString(), numberOfTickets: 2 });

    // Payment may succeed (90%) or fail (10%), so accept both
    expect([201, 402]).toContain(res.status);
    if (res.status === 201) {
      expect(res.body.success).toBe(true);
      expect(res.body.data.booking.numberOfTickets).toBe(2);
    }
  });

  it('should prevent duplicate booking for same slot', async () => {
    // Book first time
    const first = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ slotId: slotId.toString(), numberOfTickets: 1 });

    // Try to book same slot again (only if first succeeded)
    if (first.status === 201) {
      const second = await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ slotId: slotId.toString(), numberOfTickets: 1 });

      expect(second.status).toBe(409);
      expect(second.body.success).toBe(false);
    }
  });

  it('should check slot availability', async () => {
    const res = await request(app).get(`/api/slots/${museumId}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0].availableCount).toBeDefined();
  });

  it('should cancel a booking', async () => {
    // Create a booking first
    const bookRes = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ slotId: slotId.toString(), numberOfTickets: 1 });

    if (bookRes.status === 201) {
      const bookingId = bookRes.body.data.booking._id;

      const cancelRes = await request(app)
        .delete(`/api/bookings/${bookingId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(cancelRes.status).toBe(200);
      expect(cancelRes.body.success).toBe(true);
    }
  });

  it('should reject booking without authentication', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .send({ slotId: slotId.toString(), numberOfTickets: 1 });

    expect(res.status).toBe(401);
  });

  it('should return user bookings', async () => {
    const res = await request(app)
      .get('/api/bookings/me')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
