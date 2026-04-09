import os
import json
from dotenv import load_dotenv
load_dotenv()

from google import genai
from pydantic import BaseModel
from typing import List, Optional

from app.services.image_style import BASE_IMAGE_STYLE

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Cliente de Gemini (inicializado solo si hay API key válida - no placeholder)
client = None
if GEMINI_API_KEY and len(GEMINI_API_KEY) > 20 and not GEMINI_API_KEY.startswith("TU_"):
    try:
        client = genai.Client(api_key=GEMINI_API_KEY)
    except Exception:
        client = None


class AISlide(BaseModel):
    title: str
    content: str
    type: str
    layout: str
    image_prompt: Optional[str] = None


class AIPresentation(BaseModel):
    presentation_title: str
    slides: List[AISlide]


async def generate_presentation_ai(topic: str, slides_count: int, tone: str, theme: str) -> AIPresentation:
    # Si no hay API key configurada, usar modo fallback
    if not client:
        return _generate_fallback_presentation(topic, slides_count, tone, theme)
    
    prompt = f"""
    You are a senior presentation designer and content strategist.

    Create a professional presentation about: "{topic}"

    Requirements:
    - EXACTLY {slides_count} slides
    - Tone: {tone}
    - Visual theme: {theme}
    - Structure:
        1. Strong introduction
        2. {slides_count - 3} development slides
        3. Conclusion
        4. Final Q&A slide

    Slide rules:
    - Max 25 words per slide (except title slide)
    - Use strong hierarchy: big title, short bullets
    - Use layout types: center, left, right, split
    - If slide type is "image" or "mixed", ALWAYS include a detailed English image prompt
    - Image prompts must follow this style: {BASE_IMAGE_STYLE}
    - Image prompts must follow the same visual style across all slides
    - Return ONLY valid JSON

    JSON structure:
    {{
        "presentation_title": "...",
        "slides": [
            {{
                "title": "...",
                "content": "...",
                "type": "title | content | image | mixed",
                "layout": "center | left | right | split",
                "image_prompt": "English prompt (optional)"
            }}
        ]
    }}
    """

    response = client.models.generate_content(
        model="gemini-1.5-flash",
        contents=prompt,
        config={"response_mime_type": "application/json"}
    )

    data = json.loads(response.text)
    return AIPresentation(**data)


def _generate_fallback_presentation(topic: str, slides_count: int, tone: str, theme: str) -> AIPresentation:
    """Genera presentación de ejemplo sin IA (modo fallback)"""
    slides = []
    
    # Slide 1: Título
    slides.append(AISlide(
        title=topic,
        content=f"Presentación en tono {tone} con tema {theme}",
        type="title",
        layout="center",
        image_prompt=None
    ))
    
    # Slides de contenido
    for i in range(1, slides_count - 1):
        content_type = "content" if i % 2 == 1 else "mixed"
        image_prompt=f"Professional illustration about {topic}. Style: {BASE_IMAGE_STYLE}" if content_type == "mixed" else None
        
        slides.append(AISlide(
            title=f"Aspecto Clave {i}",
            content=f"Punto importante sobre {topic}. Información relevante para el desarrollo de la presentación.",
            type=content_type,
            layout="left" if i % 2 == 1 else "split",
            image_prompt=image_prompt
        ))
    
    # Slide final
    slides.append(AISlide(
        title="Conclusiones",
        content="Gracias por su atención. ¿Preguntas?",
        type="title",
        layout="center",
        image_prompt=None
    ))
    
    return AIPresentation(
        presentation_title=f"Presentación sobre {topic}",
        slides=slides
    )
