export default function PreviewPanel({
  imageUrl,
  isProcessing,
  statusText,
  error,
  onCancel,
  onStart,
}) {
  return (
    <section className="panel">
      <div className="frame">
        <img src={imageUrl} alt="Selected image" />
        {isProcessing && <div className="scanline" />}
      </div>

      {isProcessing && (
        <div className="status-row">
          <span className="spinner" />
          <span>{statusText}</span>
        </div>
      )}

      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}

      <div className="actions">
        <button className="btn btn-ghost" type="button" onClick={onCancel} disabled={isProcessing}>
          Choose another
        </button>
        <button className="btn btn-primary" type="button" onClick={onStart} disabled={isProcessing}>
          Remove background
        </button>
      </div>
    </section>
  );
}
