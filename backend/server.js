const express = require('express');
const { google } = require('googleapis');
const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());

// Gmail OAuth Configuration
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.REDIRECT_URL
);

// Fetch & Classify Emails
app.get('/api/emails', async (req, res) => {
  try {
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
    const response = await gmail.users.messages.list({ userId: 'me', maxResults: 10 });
    
    const emails = await Promise.all(response.data.messages.map(async (msg) => {
      const detail = await gmail.users.messages.get({ userId: 'me', id: msg.id });
      const snippet = detail.data.snippet;
      
      // Call AI Service for classification
      const aiRes = await axios.post(`${process.env.AI_SERVICE_URL}/classify`, { text: snippet });
      
      return {
        id: msg.id,
        snippet,
        category: aiRes.data.category,
        score: aiRes.data.confidence
      };
    }));

    res.json(emails);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => console.log('Backend running on port 5000'));