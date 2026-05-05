import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import jsQR from "jsqr";

export default function QRScannerScreen({ t, onBack, onScanSuccess }) {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);

  const [status, setStatus] = useState(t.openingCamera);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!scanned) {
      setStatus(t.openingCamera);
    }
  }, [t, scanned]);

  useEffect(() => {
    if (scanned) return;

    intervalRef.current = setInterval(() => {
      const webcam = webcamRef.current;
      const canvas = canvasRef.current;

      if (!webcam || !canvas) return;
      if (!webcam.video) return;
      if (webcam.video.readyState !== 4) return;

      const video = webcam.video;

      const videoWidth = video.videoWidth;
      const videoHeight = video.videoHeight;

      if (!videoWidth || !videoHeight) return;

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const scanWidth = 320;
      const scanHeight = 320;

      canvas.width = scanWidth;
      canvas.height = scanHeight;

      const cropSize = Math.min(videoWidth, videoHeight) * 0.6;
      const sx = (videoWidth - cropSize) / 2;
      const sy = (videoHeight - cropSize) / 2;

      ctx.drawImage(
        video,
        sx,
        sy,
        cropSize,
        cropSize,
        0,
        0,
        scanWidth,
        scanHeight,
      );

      const imageData = ctx.getImageData(0, 0, scanWidth, scanHeight);
      const code = jsQR(imageData.data, scanWidth, scanHeight);

      if (code) {
        setStatus(`${t.detectedQR}${code.data}`);

        const isValid = onScanSuccess(code.data);

        if (isValid) {
          setScanned(true);
          setStatus(t.recognition);
        } else {
          setStatus(t.notInThisQuest);
        }
      }
    }, 150);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [scanned, onScanSuccess, t]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="absolute top-0 left-0 z-20 flex w-full items-center justify-between px-4 pt-6">
        <button
          onClick={onBack}
          className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm"
        >
          {t.back}
        </button>

        <h1 className="font-semibold tracking-wide">{t.scanExhibit}</h1>
        <div className="w-18" />
      </div>

      <div className="flex min-h-screen flex-col items-center justify-center px-6">
        <div className="relative h-80 w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl">
          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            videoConstraints={{
              facingMode: { ideal: "environment" },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            }}
            onUserMedia={() => setStatus(t.cameraOpened)}
            onUserMediaError={() => setStatus(t.notAccessible)}
            className="h-full w-full object-cover"
          />

          <canvas ref={canvasRef} className="hidden" />

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative h-55 w-55">
              <div className="absolute top-0 left-0 h-10 w-10 animate-pulse rounded-tl-2xl border-t-4 border-l-4 border-white" />
              <div className="absolute top-0 right-0 h-10 w-10 animate-pulse rounded-tr-2xl border-t-4 border-r-4 border-white" />
              <div className="absolute bottom-0 left-0 h-10 w-10 animate-pulse rounded-bl-2xl border-b-4 border-l-4 border-white" />
              <div className="absolute right-0 bottom-0 h-10 w-10 animate-pulse rounded-br-2xl border-r-4 border-b-4 border-white" />
            </div>
          </div>
        </div>

        <div className="mt-8 max-w-md text-center">
          <p className="text-lg font-medium">{t.pointCamera}</p>
          <p className="mt-2 text-sm text-white/70">{status}</p>
        </div>
      </div>
    </div>
  );
}