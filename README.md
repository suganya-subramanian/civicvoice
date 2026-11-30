
# CivicVoice – AI-Powered Voice-First Civic Complaint Assistant

**Your Voice. The Right Department. A Better Community.**

CivicVoice is a voice-first civic complaint assistance prototype designed for people in India. It helps citizens describe everyday civic issues in Tamil or English, identify the relevant complaint category and department, and discover official government complaint channels based on their location.

The goal is to make civic complaint guidance easier and more accessible through voice interaction.

## Problem Statement

People across India experience civic issues such as:

- Non-functioning streetlights
- Uncollected garbage
- Blocked drainage systems
- Damaged roads and potholes
- Drinking water supply interruptions

However, citizens may not know which government department is responsible or where to submit their complaints.

Finding the correct complaint channel can involve searching multiple websites and navigating unfamiliar government portals.

## Our Solution

CivicVoice provides a simple voice-first interface where users can speak or type their civic issue in Tamil or English.

The application:

1. Accepts a complaint through voice input or text.
2. Converts speech into text using browser speech recognition.
3. Identifies the complaint category using keyword-based classification.
4. Recommends the relevant government department.
5. Uses the entered location to provide available authority guidance.
6. Displays official complaint portal links when available.

CivicVoice helps users identify where to seek assistance. It does not automatically submit complaints to government departments.

## Key Features

### 1. Voice-First Interaction
- Voice input using the browser's Web Speech API.
- Supports Tamil (`ta-IN`) and Indian English (`en-IN`).
- Displays recognized speech as editable text.
- Also supports manual text input.

### 2. Civic Complaint Classification

The current prototype supports five complaint categories:

| Complaint Category | Suggested Department |
|---|---|
| Streetlight | Municipality / Corporation |
| Garbage Collection | Municipal Sanitation Department |
| Drainage | Municipal Engineering / Drainage Department |
| Road Maintenance | Municipal Engineering / Roads Department |
| Water Supply | Municipal Water Supply Department |

Classification currently uses keyword matching in Python.

### 3. Location-Based Authority Guidance

The prototype provides location guidance for:

- Tiruchirappalli, Tamil Nadu
- Other locations within Tamil Nadu
- Locations not currently recognized

For Tiruchirappalli, the application advises users to use the Corporation grievance channel only when their complaint address is within Corporation limits.

For other locations, users are advised to verify the responsible municipality, corporation or panchayat.

### 4. Official Complaint Channels

For recognized locations, CivicVoice displays available official complaint channels.

**Tiruchirappalli Corporation Grievance System**

https://www.tccicts.com/public/frmDashboard.aspx

**Tamil Nadu Chief Minister's Helpline**

https://cmhelpline.tnega.org/portal/en/home

The application provides links for further assistance. It does not submit complaints or retrieve complaint status.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 19 |
| Frontend Build Tool | Vite |
| Backend | Python 3.12 |
| Backend Framework | FastAPI |
| Speech Recognition | Browser Web Speech API |
| Classification | Python keyword matching |
| Frontend Web Server | Nginx |
| Containerization | Docker |
| Multi-Container Setup | Docker Compose |

## System Architecture

```text
+-------------------------------+
|          Citizen              |
|       Tamil / English         |
+---------------+---------------+
                |
                v
+-------------------------------+
|       React Frontend          |
|                               |
|  Voice Input / Text Input     |
|  Speech-to-Text               |
|  Complaint Confirmation       |
+---------------+---------------+
                |
                | HTTP POST
                v
+-------------------------------+
|       FastAPI Backend         |
|                               |
|  Complaint Classification     |
|  Department Identification    |
|  Location-Based Guidance      |
|  Official Portal Information  |
+---------------+---------------+
                |
                v
+-------------------------------+
|       Result Display          |
|                               |
|  Complaint Category           |
|  Suggested Department         |
|  Local Authority Guidance     |
|  Official Complaint Links     |
+-------------------------------+
```

## Project Structure

```text
civicvoice/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py
│   │
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Docker
- Docker Compose plugin
- A modern browser with Web Speech API support (Google Chrome recommended)

Node.js and Python do not need to be installed separately to run the Dockerized application.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/civicvoice.git
```

Replace `YOUR_GITHUB_USERNAME` with the actual GitHub username after publishing the repository.

### 2. Navigate to the Project

```bash
cd civicvoice
```

### 3. Start the Application

```bash
docker compose up --build
```

Docker Compose builds and starts the frontend and backend services.

### 4. Open CivicVoice

Open the following address in your browser:

**Frontend:**

http://localhost:5173

**Backend API:**

http://localhost:8000

**FastAPI Swagger Documentation:**

http://localhost:8000/docs

### 5. Stop the Application

```bash
docker compose down
```

## How to Use CivicVoice

1. Open CivicVoice in Google Chrome.
2. Select English or Tamil.
3. Click the microphone button.
4. Speak your civic complaint.
5. Review or edit the recognized text.
6. Enter your location.
7. Click **Find My Department**.
8. Review the complaint category and suggested department.
9. Read the location guidance.
10. Visit an available official complaint portal for further assistance.

## Example Complaints

### Tamil

**Streetlight:**

எங்கள் தெருவில் ஒரு வாரமாக தெருவிளக்கு எரியவில்லை.

**Garbage Collection:**

எங்கள் பகுதியில் கடந்த மூன்று நாட்களாக குப்பைகள் அகற்றப்படவில்லை.

**Drainage:**

எங்கள் தெருவில் சாக்கடை நீர் தேங்கி நிற்கிறது.

**Road Maintenance:**

எங்கள் பகுதியில் சாலை மிகவும் சேதமடைந்து குண்டும் குழியுமாக உள்ளது.

**Water Supply:**

எங்கள் பகுதியில் கடந்த இரண்டு நாட்களாக குடிநீர் வரவில்லை.

### English

- The streetlight near my house is not working.
- Garbage has not been collected for three days.
- Drainage water is overflowing onto the road.
- The road in our area is damaged and full of potholes.
- Drinking water has not been supplied for two days.

## API Endpoints

The FastAPI backend currently exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/classify` | Classifies a civic complaint and returns department and location guidance |

### Example Request

```json
{
  "complaint": "The streetlight near my house is not working",
  "language": "en",
  "location": "Tiruchirappalli, Tamil Nadu"
}
```

### Example Response

```json
{
  "original_complaint": "The streetlight near my house is not working",
  "category": "Streetlight",
  "department": "Municipality / Corporation",
  "location": "Tiruchirappalli, Tamil Nadu",
  "state": "Tamil Nadu",
  "local_authority": "Tiruchirappalli local body",
  "authority_note": "Use the City Corporation channel only if the complaint address is within corporation limits. Otherwise, contact the relevant municipality or rural local body.",
  "official_portals": [
    {
      "name": "Tiruchirappalli Corporation Grievance System",
      "url": "https://www.tccicts.com/public/frmDashboard.aspx"
    },
    {
      "name": "Tamil Nadu CM Helpline",
      "url": "https://cmhelpline.tnega.org/portal/en/home"
    }
  ],
  "message": "Complaint classified successfully"
}
```

## Dependencies and Availability Risks

| Dependency | Purpose | Availability / Cost Risk |
|---|---|---|
| Browser Web Speech API | Voice recognition | Browser support and recognition service availability may vary |
| React | Frontend interface | Open-source dependency |
| FastAPI | Backend API | Open-source dependency |
| Python keyword matching | Complaint classification | No external AI API cost |
| Docker | Application containerization | Requires Docker installation |
| Government portals | Complaint assistance | Portal availability and government processes may change |

The current prototype does not require OpenAI, Google AI or other paid AI API keys.

If browser speech recognition is unavailable, users can enter their complaints using the text input option.

## Current Limitations

CivicVoice is a working prototype, not a complete government complaint management platform.

Current limitations include:

- Complaint classification is keyword-based rather than AI/LLM-based.
- Speech recognition depends on browser support and availability.
- Location identification currently covers selected Tamil Nadu locations, with general guidance for other locations.
- Government department recommendations are guidance, not official confirmation of responsibility.
- The application does not automatically submit complaints.
- Complaint tracking and status updates are not implemented.
- The application does not verify the user's exact ward or local administrative boundary.

## Future Enhancements

- Expand location coverage across Indian states and local bodies.
- Improve multilingual support for additional Indian languages.
- Introduce more flexible complaint understanding.
- Integrate verified government complaint channels where supported.
- Add complaint submission and status tracking through authorized integrations.
- Improve accessibility for users with different needs.

## Target Users

CivicVoice is intended for:

- Residents reporting everyday civic issues.
- Students and working professionals.
- People who find government complaint processes difficult to navigate.
- Tamil-speaking and English-speaking citizens.
- Residents in urban and rural communities.

## Vision

To make civic complaint guidance more accessible by allowing people to explain local problems naturally through their voice and discover the appropriate government channels.

**CivicVoice – Your Voice. The Right Department. A Better Community.**

---

**Hackathon Prototype:** Built for the Scaler × Wispr Flow Build Out Loud Hackathon, Round 2.
