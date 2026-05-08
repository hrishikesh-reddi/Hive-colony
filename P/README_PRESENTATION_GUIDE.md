# Presentation Script & Guide

If your teacher asks to see the code for specific assignment requirements, open the `presentation/` folder and show her these exact files. They contain the isolated logic stripped of all the messy frontend code so she can see exactly what she is asking for.

## 1. "Where is the MongoDB Database?"
**Show her:** `mongodb_snapshot.json`
**What to say:** "MongoDB is a NoSQL database that runs as a background service on port 27017, so there isn't a single local file I can open like SQLite. However, I have exported a snapshot of our database into `mongodb_snapshot.json` so you can see exactly how the Users, Posts, and Follow relationships are stored using ObjectIds and BSON formats."

## 2. "Show me the JSP requirement (Public Profiles without login)"
**Show her:** `public_profile.jsp`
**What to say:** "Here is the JSP page handling the server-side rendering for public profiles. It accepts a username parameter and generates the HTML securely on the backend without requiring the user to be logged in, fulfilling the public profile requirement."

## 3. "How does the Personalized Feed Aggregation work?"
**Show her:** `feed_aggregation.js`
**What to say:** "We use MongoDB's Aggregation Pipeline. First, we query the `Follow` collection to get an array of User IDs that the current user follows. Then, we use the `$match` operator to find posts authored by those users, and the `$sort` operator to order them by recency (`createdAt: -1`)."

## 4. "How are you handling Security and Authentication?"
**Show her:** `jwt_auth.js`
**What to say:** "We are using JSON Web Tokens (JWT). When a user logs in, we use `jwt.sign` to generate an encrypted token. For protected actions like posting or liking, the request goes through our `authenticate` middleware, which uses `jwt.verify` to ensure the token is valid before proceeding."

## 5. "How do Live Notifications work?"
**Show her:** `socket_notifications.js`
**What to say:** "We integrated `Socket.io`. When a user logs in, they emit a 'join' event and are placed into a private Socket room based on their MongoDB User ID (`user:123`). Whenever someone likes their post or follows them, the backend emits a real-time event directly to that specific room, updating the bell icon instantly without refreshing the page."
