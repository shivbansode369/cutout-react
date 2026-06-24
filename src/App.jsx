import { useCallback, useState } from "react";
import Topbar from "./components/Topbar";
import UploadPanel from "./components/UploadPanel";
import PreviewPanel from "./components/PreviewPanel";
import ResultPanel from "./components/ResultPanel";
import Toast from "./components/Toast";
import { useBackgroundRemoval, STAGE } from "./hooks/useBackgroundRemoval";

export default function App() {
  const {
    stage,
    originalUrl,
    resultUrl,
    isProcessing,
    uploadError,
    processError,
    statusText,
    selectFile,
    cancelPreview,
    removeBackground,
    reset,
  } = useBackgroundRemoval();

  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3200);
  }, []);

  return (
    <>
      <div className="noise" />
      <div className="glow" />
      <Topbar />

      <main className="stage">
        {stage === STAGE.UPLOAD && (
          <UploadPanel onFileSelected={selectFile} error={uploadError} />
        )}

        {stage === STAGE.PREVIEW && (
          <PreviewPanel
            imageUrl={originalUrl}
            isProcessing={isProcessing}
            statusText={statusText}
            error={processError}
            onCancel={cancelPreview}
            onStart={removeBackground}
          />
        )}

        {stage === STAGE.RESULT && (
          <ResultPanel
            beforeSrc={originalUrl}
            afterSrc={resultUrl}
            onRestart={reset}
            onToast={showToast}
          />
        )}
      </main>

      <Toast message={toastMsg} visible={toastVisible} />
    </>
  );
}
