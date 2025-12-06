# Portfolio Backend

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure email settings:**
   - Copy `.env.example` to `.env`
   - Update `EMAIL_PASS` with your Gmail App Password
   - To get Gmail App Password:
     - Go to Google Account settings
     - Enable 2-Factor Authentication
     - Generate App Password for "Mail"
     - Use that password in `.env`

3. **Run the server:**
   ```bash
   npm run dev  # For development with auto-restart
   # or
   npm start    # For production
   ```

## API Endpoints

- `POST /api/contact` - Send contact form data
- `GET /api/health` - Health check

## Features

- Contact form email handling
- Auto-reply to form submissions
- CORS enabled for frontend integration
- Environment variable configuration