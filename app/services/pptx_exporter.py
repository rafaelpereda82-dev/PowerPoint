from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_AUTO_SHAPE_TYPE
from typing import List
import os

from app.design.layouts import LAYOUTS
from app.design.themes import THEMES
from app.design.backgrounds import apply_background


def add_decorative_shape(slide, theme, shape_type="header"):
    """Agrega shape decorativo (barra lateral o header)"""
    if shape_type == "header":
        shape = slide.shapes.add_shape(
            MSO_AUTO_SHAPE_TYPE.RECTANGLE,
            Inches(0), Inches(0), Inches(10), Inches(0.4)
        )
    elif shape_type == "sidebar":
        shape = slide.shapes.add_shape(
            MSO_AUTO_SHAPE_TYPE.RECTANGLE,
            Inches(0), Inches(0), Inches(0.3), Inches(7.5)
        )
    elif shape_type == "accent":
        shape = slide.shapes.add_shape(
            MSO_AUTO_SHAPE_TYPE.RECTANGLE,
            Inches(9.5), Inches(6.5), Inches(0.5), Inches(1)
        )
    else:
        return

    fill = shape.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor.from_string(theme["primary"].replace("#", ""))
    shape.line.fill.background()


def add_title(slide, text, theme, align="center"):
    """Agrega título con jerarquía visual profesional"""
    box = slide.shapes.add_textbox(Inches(0.5), Inches(0.4), Inches(9), Inches(1.2))
    frame = box.text_frame
    frame.text = text

    p = frame.paragraphs[0]
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.name = theme["title_font"]

    if align == "center":
        p.alignment = PP_ALIGN.CENTER
    elif align == "right":
        p.alignment = PP_ALIGN.RIGHT
    else:
        p.alignment = PP_ALIGN.LEFT


def add_content(slide, text, theme, align="left"):
    """Agrega contenido con tipografía profesional"""
    box = slide.shapes.add_textbox(Inches(0.5), Inches(1.8), Inches(5.5), Inches(4))
    frame = box.text_frame
    frame.text = text
    frame.word_wrap = True

    p = frame.paragraphs[0]
    p.font.size = Pt(24)
    p.font.name = theme["body_font"]

    if align == "center":
        p.alignment = PP_ALIGN.CENTER
    elif align == "right":
        p.alignment = PP_ALIGN.RIGHT
    else:
        p.alignment = PP_ALIGN.LEFT


def add_image(slide, img_path, layout):
    """Agrega imagen según el layout especificado"""
    if not os.path.exists(img_path):
        return

    if layout == "right" or layout == "right_content":
        slide.shapes.add_picture(img_path, Inches(6), Inches(1.8), width=Inches(3.5))
    elif layout == "left" or layout == "left_content":
        slide.shapes.add_picture(img_path, Inches(0.5), Inches(1.8), width=Inches(3.5))
    elif layout == "right_half" or layout == "split":
        slide.shapes.add_picture(img_path, Inches(5), Inches(1.8), width=Inches(4))
    elif layout == "full" or layout == "image_full":
        slide.shapes.add_picture(img_path, Inches(0), Inches(0), width=Inches(10))
    elif layout == "title_center":
        slide.shapes.add_picture(img_path, Inches(2.5), Inches(3), width=Inches(5))


def export_presentation_to_pptx(presentation_data, output_path: str):
    """
    Exporta presentación a PPTX con layouts profesionales
    presentation_data: instancia de PresentationSchema
    """
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)

    theme = THEMES.get(presentation_data.theme, THEMES["modern"])

    for slide_data in presentation_data.slides:
        # Layout en blanco para control total
        slide_layout = prs.slide_layouts[6]  # Blank layout
        slide = prs.slides.add_slide(slide_layout)

        # Aplicar fondo según tema
        apply_background(slide, theme)

        # Agregar shapes decorativos
        add_decorative_shape(slide, theme, shape_type="header")
        if theme.get("shadow"):
            add_decorative_shape(slide, theme, shape_type="sidebar")

        # Obtener configuración de layout
        layout_config = LAYOUTS.get(slide_data.layout, LAYOUTS.get("left_content", {}))
        title_align = layout_config.get("title_align", "center")
        content_align = layout_config.get("content_align", "left")
        image_position = layout_config.get("image_position")

        # Agregar título
        add_title(slide, slide_data.title, theme, align=title_align)

        # Agregar contenido (si no es slide solo de imagen)
        if slide_data.type != "image":
            add_content(slide, slide_data.content, theme, align=content_align)

        # Agregar imagen si existe
        if slide_data.image_prompt:
            img_path = f"images/{slide_data.id}.png"
            if os.path.exists(img_path):
                add_image(slide, img_path, slide_data.layout)

    prs.save(output_path)
    return output_path
