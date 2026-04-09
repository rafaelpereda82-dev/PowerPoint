import os
from dotenv import load_dotenv
load_dotenv()

from google import genai

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Cliente solo si hay API key válida
client = None
if GEMINI_API_KEY and len(GEMINI_API_KEY) > 20 and not GEMINI_API_KEY.startswith("TU_"):
    try:
        client = genai.Client(api_key=GEMINI_API_KEY)
    except Exception:
        client = None


def generate_image(prompt: str, output_path: str):
    """Genera imagen con Gemini y la guarda en output_path"""
    if not client:
        print(f"[IMAGE] No API key, skipping image generation for: {prompt[:50]}...")
        return None
    
    try:
        response = client.models.generate_image(
            model="gemini-1.5-flash",
            prompt=prompt,
            size="1024x1024"
        )

        image_bytes = response.images[0].data
        os.makedirs(os.path.dirname(output_path), exist_ok=True)

        with open(output_path, "wb") as f:
            f.write(image_bytes)

        return output_path
    except Exception as e:
        print(f"[IMAGE] Error generating image: {e}")
        return None
