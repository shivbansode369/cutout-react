import { useCallback, useRef, useState } from "react";

/*
 * IMPORTANT — API key
 * --------------------
 * Don't put a real remove.bg key in VITE_REMOVEBG_API_KEY for anything you
 * deploy publicly. Vite inlines import.meta.env.* values into the built
 * JS bundle at build time, so it would be just as exposed in production as
 * the old hardcoded key was. It's fine for local dev only.
 * For production, call your own backend, which holds the real key server-side.
 * See README.md.
 */
const API_URL = "https://api.remove.bg/v1.0/removebg";
const API_KEY = import.meta.env.VITE_REMOVEBG_API_KEY || "";

export const MAX_FILE_MB = 12;
export const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];

export const STAGE = {
  UPLOAD: "upload",
  PREVIEW: "preview",
  RESULT: "result",
};

function validateFile(file) {
  if (!file) return "No file selected.";
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return "Use a PNG, JPG, or WEBP image.";
  }
  if (file.size > MAX_FILE_MB * 1024 * 1024) {
    return `Keep it under ${MAX_FILE_MB}MB — this one is ${(file.size / (1024 * 1024)).toFixed(1)}MB.`;
  }
  return null;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });
}

/**
 * Owns the whole upload -> preview -> remove -> result state machine.
 * Components stay dumb; all transitions happen here.
 */
export function useBackgroundRemoval() {
  const [stage, setStage] = useState(STAGE.UPLOAD);
  const [file, setFile] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(null); // data URL of the original
  const [resultUrl, setResultUrl] = useState(null); // object URL of the cutout PNG
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [processError, setProcessError] = useState(null);
  const [statusText, setStatusText] = useState("");

  const objectUrlRef = useRef(null); // track for cleanup

  const selectFile = useCallback(async (incomingFile) => {
    const err = validateFile(incomingFile);
    if (err) {
      setUploadError(err);
      return;
    }
    setUploadError(null);

    try {
      const dataUrl = await fileToDataUrl(incomingFile);
      setFile(incomingFile);
      setOriginalUrl(dataUrl);
      setProcessError(null);
      setStage(STAGE.PREVIEW);
    } catch {
      setUploadError("Something went wrong reading that file. Try another.");
    }
  }, []);

  const cancelPreview = useCallback(() => {
    setFile(null);
    setOriginalUrl(null);
    setStage(STAGE.UPLOAD);
  }, []);

  const removeBackground = useCallback(async () => {
    if (!file) return;

    if (!API_KEY) {
      setProcessError(
        "No API key configured yet — set VITE_REMOVEBG_API_KEY in your .env file (see README)."
      );
      return;
    }

    setProcessError(null);
    setIsProcessing(true);
    setStatusText("Tracing the subject…");

    const formData = new FormData();
    formData.append("image_file", file);
    formData.append("size", "auto");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "X-Api-Key": API_KEY },
        body: formData,
      });

      if (!res.ok) {
        let message = `The service returned an error (${res.status}).`;
        try {
          const body = await res.json();
          if (body?.errors?.[0]?.title) message = body.errors[0].title;
        } catch {
          /* not JSON, keep default */
        }
        throw new Error(message);
      }

      setStatusText("Lifting it off the background…");
      const blob = await res.blob();

      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      const url = URL.createObjectURL(blob);
      objectUrlRef.current = url;

      setResultUrl(url);
      setStage(STAGE.RESULT);
    } catch (err) {
      setProcessError(
        err.message === "Failed to fetch"
          ? "Couldn't reach the background-removal service. Check your connection and try again."
          : err.message || "Something went wrong removing the background. Try again."
      );
    } finally {
      setIsProcessing(false);
      setStatusText("");
    }
  }, [file]);

  const reset = useCallback(() => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = null;
    setFile(null);
    setOriginalUrl(null);
    setResultUrl(null);
    setProcessError(null);
    setUploadError(null);
    setStage(STAGE.UPLOAD);
  }, []);

  return {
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
  };
}
