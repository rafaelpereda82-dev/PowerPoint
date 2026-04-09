from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_AUTO_SHAPE_TYPE
from pptx.util import Inches


def apply_background(slide, theme):
    """Aplica fondo según el tema: sólido o gradiente"""
    fill = slide.background.fill

    if theme["background"] == "solid":
        fill.solid()
        fill.fore_color.rgb = RGBColor.from_string(theme["secondary"].replace("#", ""))

    elif theme["background"] == "gradient":
        fill.gradient()
        stops = fill.gradient_stops
        stops[0].color.rgb = RGBColor.from_string(theme["primary"].replace("#", ""))
        stops[1].color.rgb = RGBColor.from_string(theme["secondary"].replace("#", ""))

    # Decorative bar (header)
    shape = slide.shapes.add_shape(
        MSO_AUTO_SHAPE_TYPE.RECTANGLE,
        Inches(0), Inches(0), Inches(10), Inches(0.35)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = RGBColor.from_string(theme["primary"].replace("#", ""))
    shape.line.fill.background()
