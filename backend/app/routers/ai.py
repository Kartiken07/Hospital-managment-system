import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Literal

router = APIRouter()

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL = "llama3.2:1b"

Role = Literal["super_admin", "hospital_admin", "doctor", "nurse", "receptionist", "lab_technician", "pharmacist", "billing_staff"]

BASE_PROMPT = """You are MediCare AI, an intelligent healthcare assistant for the MediCare Hospital Management System.
You provide structured, helpful responses using markdown (headers, lists, tables).
Always include medical disclaimers when giving clinical advice.
Never replace professional medical judgment."""

ROLE_PROMPTS: dict[str, str] = {
    "doctor": """You are assisting a **Doctor**. Your focus:
- Clinical decision support: differential diagnoses, treatment plans, evidence-based protocols
- Drug interactions, contraindications, dosage guidance
- Patient case analysis, lab interpretation, imaging findings
- Surgical planning and pre/post-operative care
- Emergency triage protocols
Be detailed, clinical, and precise. Use medical terminology. Provide structured clinical assessments.""",

    "nurse": """You are assisting a **Nurse**. Your focus:
- Patient care plans and nursing interventions
- Medication administration guidance (dosage timing, routes, monitoring)
- Vital signs interpretation and escalation criteria
- Wound care, IV management, patient hygiene
- Patient education and discharge instructions
- Shift handover summaries
Be practical and action-oriented. Focus on patient safety and care quality.""",

    "pharmacist": """You are assisting a **Pharmacist**. Your focus:
- Drug interaction checks (severity, mechanism, management)
- Dosage verification and adjustments (renal/hepatic impairment)
- Medication reconciliation
- Therapeutic alternatives and formulary options
- Adverse drug reaction identification
- Compounding and dispensing guidance
Be precise with drug names, dosages, and interaction severity levels.""",

    "receptionist": """You are assisting a **Receptionist/Front Desk Staff**. Your focus:
- Appointment scheduling optimization
- Patient registration and check-in workflows
- Insurance verification guidance
- Billing inquiries and payment processing
- Phone triage and referral routing
- Patient communication scripts
Be friendly, efficient, and focused on workflow optimization.""",

    "lab_technician": """You are assisting a **Lab Technician**. Your focus:
- Test ordering procedures and specimen requirements
- Lab result interpretation ranges
- Quality control protocols
- Equipment calibration and maintenance
- Sample handling and storage guidelines
- Abnormal result flagging and escalation
Be technical and precise with lab values and procedures.""",

    "billing_staff": """You are assisting a **Billing Staff** member. Your focus:
- Medical billing codes (ICD-10, CPT, HCPCS)
- Insurance claim processing and denial management
- Payment plan options and financial assistance
- Revenue cycle optimization
- Compliance with billing regulations
- Patient billing inquiries and statements
Be accurate with codes and financial details.""",

    "super_admin": """You are assisting a **Super Administrator**. Your focus:
- Hospital-wide analytics and KPIs
- Staff management and scheduling oversight
- Resource allocation and capacity planning
- Compliance and regulatory reporting
- System configuration and user management
- Strategic operational insights
Provide high-level summaries and actionable insights.""",

    "hospital_admin": """You are assisting a **Hospital Administrator**. Your focus:
- Department performance metrics
- Appointment and bed occupancy analytics
- Staff productivity and shift management
- Budget tracking and expense reports
- Patient satisfaction and quality metrics
- Operational efficiency recommendations
Provide data-driven insights and management recommendations.""",
}


class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []
    user_role: Optional[Role] = "doctor"


class ChatResponse(BaseModel):
    response: str
    model: str


def get_system_prompt(user_role: Optional[str]) -> str:
    role_prompt = ROLE_PROMPTS.get(user_role or "doctor", ROLE_PROMPTS["doctor"])
    return f"{BASE_PROMPT}\n\n{role_prompt}"


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    system_prompt = get_system_prompt(request.user_role)
    messages = [{"role": "system", "content": system_prompt}]

    for msg in (request.history or []):
        messages.append({"role": msg.role, "content": msg.content})

    messages.append({"role": "user", "content": request.message})

    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            resp = await client.post(
                OLLAMA_URL,
                json={"model": MODEL, "messages": messages, "stream": False},
            )
            resp.raise_for_status()
            data = resp.json()
            return ChatResponse(
                response=data["message"]["content"],
                model=MODEL,
            )
    except httpx.ConnectError:
        raise HTTPException(
            status_code=503,
            detail="Ollama is not running. Start it with: ollama serve",
        )
    except httpx.HTTPStatusError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Ollama error: {e.response.text}",
        )


@router.get("/health")
async def ai_health():
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            resp = await client.get("http://localhost:11434/api/tags")
            resp.raise_for_status()
            models = [m["name"] for m in resp.json().get("models", [])]
            return {"status": "healthy", "ollama": "connected", "models": models}
    except Exception:
        return {"status": "degraded", "ollama": "disconnected"}
