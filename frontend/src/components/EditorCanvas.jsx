import { Stage, Layer, Text, Image as KonvaImage } from "react-konva";
import useImage from "use-image";

export default function EditorCanvas({ slide }) {
  const [img] = useImage(
    slide.image_prompt
      ? `http://127.0.0.1:8000/images/${slide.id}.png` 
      : null
  );

  return (
    <div className="border border-slate-800 rounded-xl bg-slate-900 p-4">
      <Stage width={800} height={450} className="mx-auto">
        <Layer>
          {img && <KonvaImage image={img} width={800} height={450} />}

          <Text
            text={slide.title}
            x={40}
            y={40}
            fontSize={36}
            fontStyle="bold"
            fill="white"
            draggable
          />

          <Text
            text={slide.content}
            x={40}
            y={120}
            width={700}
            fontSize={22}
            fill="white"
            draggable
          />
        </Layer>
      </Stage>
    </div>
  );
}
