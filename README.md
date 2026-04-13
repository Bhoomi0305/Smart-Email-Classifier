# Smart Email Classifier + Auto Responder

## Setup Instructions
1. **Environment**: Copy `.env.example` to `.env` and add your Google OAuth Credentials.
2. **Launch**: Run `docker-compose up --build`.
3. **AI Model**: The first run will download the BERT base model (~400MB).
4. **Access**:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000
   - AI Service: http://localhost:8000/docs