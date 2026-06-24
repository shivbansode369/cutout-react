import { useCallback, useState } from "react";
import SideBySide from "./SideBySide";
import BackgroundSwatches from "./BackgroundSwatches";

const CHECKER_BG = {
  backgroundImage: `
    linear-gradient(45deg, #2a2d36 25%, transparent 25%, transparent 75%, #2a2d36 75%),
    linear-gradient(45deg, #2a2d36 25%, transparent 25%, transparent 75%, #2a2d36 75%)`,
  backgroundSize: "24px 24px",
  backgroundPosition: "0 0, 12px 12px",
  backgroundColor: "#1d1f26",
};

function backgroundStyleFor(bg) {
  if (bg === "checker") return CHECKER_BG;
  return { backgroundImage: "none", backgroundColor: bg };
}

export default function ResultPanel({ beforeSrc, afterSrc, onRestart, onToast }) {
  const [bg, setBg] = useState("checker");

  const handleDownload = useCallback(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");

      if (bg !== "checker") {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);

      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "cutout.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        onToast?.("Saved cutout.png");
      }, "image/png");
    };
    img.src = afterSrc;
  }, [afterSrc, bg, onToast]);

  return (
    <section className="panel panel-wide">
      <SideBySide
        beforeSrc={beforeSrc}
        afterSrc={afterSrc}
        afterBackgroundStyle={backgroundStyleFor(bg)}
      />

      <BackgroundSwatches activeBg={bg} onChange={setBg} />

      <div className="actions">
        <button className="btn btn-ghost" type="button" onClick={onRestart}>
          Start over
        </button>
        <button className="btn btn-primary" type="button" onClick={handleDownload}>
          Download PNG
        </button>
      </div>
    </section>
  );
}
