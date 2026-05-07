# API Reference

The MuseMitra Backend provides a RESTful API. All requests and responses are in JSON format.

## Standard Response Structure
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

## Endpoints

### Authentication
- `POST /api/auth/register`: Create a new user account.
- `POST /api/auth/login`: Authenticate and receive a JWT.
- `GET /api/auth/me`: Get current user profile (Auth required).

### Museums
- `GET /api/museums`: List all museums (Support query params: `search`, `category`).
- `GET /api/museums/:id`: Get details for a specific museum.
- `POST /api/museums`: Create a museum (Admin only).
- `PUT /api/museums/:id`: Update a museum (Admin only).
- `DELETE /api/museums/:id`: Delete a museum (Admin only).

### Slots
- `GET /api/slots/:museumId`: Get all available slots for a museum.
- `POST /api/slots`: Create a new slot (Admin only).
- `DELETE /api/slots/:id`: Delete a slot (Admin only).

### Bookings
- `POST /api/bookings`: Create a new booking (Auth required).
- `GET /api/bookings/me`: Get bookings for the logged-in user.
- `GET /api/bookings/admin`: Get summary and list of all bookings (Admin only).
- `DELETE /api/bookings/:id`: Cancel a booking.

### Chat
- `POST /api/chat`: Send a message to the rule-based chatbot.

## Authorization
Routes marked with **Auth required** must include the `Authorization` header:
`Authorization: Bearer <your_jwt_token>`
