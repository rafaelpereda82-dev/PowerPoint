from pydantic import BaseModel
from typing import List, Literal, Optional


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


class AISlide(BaseModel):
    title: str
    content: str
    type: str
    layout: str
    image_prompt: str | None = None


class AIPresentation(BaseModel):
    presentation_title: str
    slides: List[AISlide]
