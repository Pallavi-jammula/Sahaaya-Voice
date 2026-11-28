
# Sahaaya Voice – Your Voice, Your Civic Helpdesk

## About the Project

Sahaaya Voice is a multilingual, voice-first civic complaint reporting web application designed to make reporting everyday public infrastructure problems easier for Indian citizens.

It helps elderly people, rural residents, and people who are more comfortable speaking in their regional language than typing.

## Problem Statement

Many citizens face difficulties reporting civic issues because of language barriers, complicated online forms, and limited digital literacy.

## Our Solution

Sahaaya Voice provides a simple interface where users can report civic problems using their voice in English, Telugu, or Hindi.

## Key Features

- Multilingual support: English, Telugu, and Hindi.
- Voice-based complaint input.
- Text input as an alternative.
- Multiple complaint categories.
- Location entry.
- Complaint photo upload.
- Review and confirmation before submission.
- Automatic complaint reference number.
- Complaint history.
- Track complaints using reference numbers.
- Voice announcements for complaint status.
- Responsive design for mobile and desktop.

## Technology Stack

- HTML
- CSS
- JavaScript
- Web Speech API
- Browser Local Storage
- Docker
- Nginx

## How to Run the Project

### Prerequisites

- Docker Desktop installed and running.

### Steps

1. Clone this repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd Sahaaya-Voice
   ```

3. Start the application:

   ```bash
   docker compose up -d
   ```

4. Open your browser and visit:

   http://localhost:8080

### Stop the application

```bash
docker compose down
```

## How It Works

1. Select your preferred language.
2. Speak or type your civic complaint.
3. Choose the complaint category.
4. Enter the location.
5. Upload a photo if available.
6. Review and confirm the complaint.
7. Receive a unique reference number.
8. Track the complaint using the reference number.

## Important Note

This is a demonstration prototype. Complaints are stored locally in the browser and are not submitted to actual government departments. Complaint tracking demonstrates the application's local functionality.

## Future Improvements

- Integration with official civic complaint portals.
- Real-time complaint status updates.
- GPS-based location detection.
- More Indian regional languages.
- Secure backend and database integration.

## Project Goal

To make civic problem reporting more accessible, inclusive, and convenient through voice-first technology.
