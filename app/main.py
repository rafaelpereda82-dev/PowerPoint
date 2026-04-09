from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Literal, Optional
from uuid import uuid4
import os

from app.services.ai_content import generate_presentation_ai
from app.services.pptx_exporter import export_presentation_to_pptx
from app.services.image_generator import generate_image

app = FastAPI(
    title="AI Presentations API PRO",
    version="2.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class GeneratePresentationRequest(BaseModel):
    topic: str
    slides_count: int = 7
    tone: Literal["corporate", "educational", "marketing"] = "corporate"
    theme: Literal["modern", "minimal", "vibrant", "elegant", "nature"] = "modern"


class SlideSchema(BaseModel):
    id: str
    type: Literal["title", "content", "image", "mixed"]
    title: str
    content: str
    layout: str
    image_prompt: Optional[str] = None


class PresentationSchema(BaseModel):
    title: str
    topic: str
    tone: str
    theme: str
    slides: List[SlideSchema]


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/")
async def root():
    return {
        "message": "AI Presentations API PRO",
        "version": "2.0.0",
        "docs": "/docs",
        "endpoints": {
            "health": "/health",
            "generate": "POST /api/presentations/generate",
            "export": "POST /api/presentations/export"
        }
    }


@app.post("/api/presentations/generate", response_model=PresentationSchema)
async def generate_presentation(payload: GeneratePresentationRequest):

    ai_data = await generate_presentation_ai(
        topic=payload.topic,
        slides_count=payload.slides_count,
        tone=payload.tone,
        theme=payload.theme
    )

    slides = []
    for s in ai_data.slides:
        slide_id = str(uuid4())

        # GENERAR IMAGEN SI HAY PROMPT
        if s.image_prompt:
            generate_image(
                prompt=s.image_prompt,
                output_path=f"images/{slide_id}.png"
            )

        slides.append(
            SlideSchema(
                id=slide_id,
                type=s.type,
                title=s.title,
                content=s.content,
                layout=s.layout,
                image_prompt=s.image_prompt
            )
        )

    presentation = PresentationSchema(
        title=ai_data.presentation_title,
        topic=payload.topic,
        tone=payload.tone,
        theme=payload.theme,
        slides=slides
    )

    return presentation


@app.post("/api/presentations/export")
async def export_presentation(presentation: PresentationSchema):
    os.makedirs("exports", exist_ok=True)
    filename = f"exports/{presentation.title.replace(' ', '_')}.pptx"
    export_presentation_to_pptx(presentation, filename)
    return FileResponse(filename, media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
                        filename=os.path.basename(filename))
