import { useCallback, useEffect, useRef, useState } from "react";

export default function UploadPanel({ onFileSelected, error }) {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const openPicker = () => fileInputRef.current?.click();

  const handleInputChange = (e) => {
    const f = e.target.files[0];
    if (f) onFileSelected(f);
    e.target.value = ""; // allow re-selecting the same file later
  };

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const f = e.dataTransfer.files[0];
      if (f) onFileSelected(f);
    },
    [onFileSelected]
  );

  // clipboard paste support, active only while this panel is mounted
  useEffect(() => {
    const handlePaste = (e) => {
      const item = [...e.clipboardData.items].find((i) => i.type.startsWith("image/"));
      if (item) onFileSelected(item.getAsFile());
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [onFileSelected]);

  return (
    <section className="panel">
      <div
        className={`drop${dragOver ? " drag-over" : ""}`}
        onClick={openPicker}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOver(false);
        }}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          hidden
          onChange={handleInputChange}
        />

        <div className="drop-art" aria-hidden="true">
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
          <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
            <path
              d="M24 6v24M24 6l-8 8M24 6l8 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 32v6a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4v-6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1>Drop an image, or pick one</h1>
        <p>PNG, JPG, or WEBP — the background disappears in seconds.</p>

        <button
          className="btn btn-primary"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openPicker();
          }}
        >
          Choose an image
        </button>

        {error && (
          <p className="drop-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <p className="hint">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 5.2v3.6M8 11v.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        Nothing uploads until you press <strong>Remove background</strong> on the next screen.
      </p>
    </section>
  );
}
