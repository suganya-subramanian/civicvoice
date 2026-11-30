from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI(
    title="CivicVoice API",
    description="Voice-first civic complaint assistance",
    version="1.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ComplaintRequest(BaseModel):
    complaint: str
    language: str = "en"
    location: str = ""


def identify_category(complaint):

    complaint = complaint.lower()

    categories = [
        (
            "Streetlight",
            "Municipality / Corporation",
            ["streetlight", "street light", "street lamp",
             "தெருவிளக்கு", "மின்விளக்கு"]
        ),
        (
            "Garbage Collection",
            "Municipal Sanitation Department",
            ["garbage", "trash", "waste",
             "குப்பை", "கழிவு", "குப்பைகள்"]
        ),
        (
            "Drainage",
            "Municipal Engineering / Drainage Department",
            ["drainage", "drain", "sewage",
             "சாக்கடை", "கால்வாய்", "கழிவுநீர்"]
        ),
        (
            "Road Maintenance",
            "Municipal Engineering / Roads Department",
            ["road", "pothole", "damaged road",
             "சாலை", "குழி", "சாலையில்"]
        ),
        (
            "Water Supply",
            "Municipal Water Supply Department",
            ["water", "water supply", "drinking water",
             "தண்ணீர்", "குடிநீர்", "குழாய் நீர்"]
        )
    ]

    for category, department, keywords in categories:
        if any(word in complaint for word in keywords):
            return category, department

    return "Other Civic Issue", "Needs further review"


def identify_authority(location):

    location_lower = location.lower()

    trichy_names = [
        "trichy",
        "tiruchirappalli",
        "tiruchirapalli",
        "திருச்சி",
        "திருச்சிராப்பள்ளி"
    ]

    if any(name in location_lower for name in trichy_names):

        return {
            "state": "Tamil Nadu",
            "local_authority": "Tiruchirappalli local body",
            "authority_note": (
                "Use the City Corporation channel only if the "
                "complaint address is within corporation limits. "
                "Otherwise, contact the relevant municipality or "
                "rural local body."
            ),
            "official_portals": [
                {
                    "name": "Tiruchirappalli Corporation Grievance System",
                    "url": "https://www.tccicts.com/public/frmDashboard.aspx"
                },
                {
                    "name": "Tamil Nadu CM Helpline",
                    "url": "https://cmhelpline.tnega.org/portal/en/home"
                }
            ]
        }

    if "tamil nadu" in location_lower or "தமிழ்நாடு" in location_lower:

        return {
            "state": "Tamil Nadu",
            "local_authority": "Relevant local municipality / corporation / panchayat",
            "authority_note": (
                "Please verify the responsible local body "
                "using your full address."
            ),
            "official_portals": [
                {
                    "name": "Tamil Nadu CM Helpline",
                    "url": "https://cmhelpline.tnega.org/portal/en/home"
                }
            ]
        }

    return {
        "state": "Not identified",
        "local_authority": "Relevant local government body",
        "authority_note": (
            "Please verify the responsible department "
            "and official complaint channel for your location."
        ),
        "official_portals": []
    }


@app.get("/")
def home():

    return {
        "message": "Welcome to CivicVoice API",
        "status": "running"
    }


@app.post("/classify")
def classify_complaint(request: ComplaintRequest):

    category, department = identify_category(request.complaint)

    authority = identify_authority(request.location)

    return {
        "original_complaint": request.complaint,
        "category": category,
        "department": department,
        "location": request.location,
        "state": authority["state"],
        "local_authority": authority["local_authority"],
        "authority_note": authority["authority_note"],
        "official_portals": authority["official_portals"],
        "message": "Complaint classified successfully"
    }
