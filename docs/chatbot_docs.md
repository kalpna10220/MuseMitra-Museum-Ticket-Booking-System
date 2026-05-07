# Chatbot Documentation

MuseMitra features a custom-built, rule-based chatbot to assist users in their booking journey.

## Logic: Pattern Matching Engine
The chatbot uses a scoring algorithm to match user input against pre-defined intents:
1. **Tokenization**: Input is normalized (lowercase, punctuation removed) and split into words.
2. **Scoring**: Each intent's patterns are compared against the input tokens.
   - **Exact Matching**: Matches are calculated based on whole words.
   - **Length Weighting**: Longer pattern matches (multi-word) receive a bonus for higher specificity.
3. **Thresholding**: A minimum score (0.6) is required to trigger an intent. If no intent meets the threshold, a fallback response is used.

## Configuration
- **Intents (`chatbot/intents/intents.json`)**: Contains categories like `greeting`, `timings`, `pricing`, `booking_steps`, and `cancellation`.
- **Responses (`chatbot/responses/responses.json`)**: Contains the fallback logic when no match is found.

## Features
- **Typing Indicator**: Animated UI to simulate a conversation.
- **Session History**: Persists current conversation in memory during the browser session.
- **Admin Visibility**: Chat logs are saved to the database (planned for future dashboard expansion).
