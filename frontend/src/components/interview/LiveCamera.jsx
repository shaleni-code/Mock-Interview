import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { VideoCameraIcon } from "@heroicons/react/24/outline";
import { analyzeWebcam } from "../../api/webcam";

export default function LiveCamera({
  onAnalysis,
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState("");

  useEffect(() => {
    startCamera();

    return () => stopCamera();
  }, []);
  const startCamera = async () => {
  try {
    const stream =
      await navigator.mediaDevices.getUserMedia({
        video: {
          width: 640,
          height: 480,
        },
      });

    videoRef.current.srcObject = stream;

    videoRef.current.onloadedmetadata = () => {
      videoRef.current.play();
      setCameraReady(true);
    };

  } catch (error) {
    console.error(error);

    setCameraError(
      "Unable to access webcam."
    );
  }
};

const stopCamera = () => {
  if (!videoRef.current?.srcObject) return;

  videoRef.current.srcObject
    .getTracks()
    .forEach((track) => track.stop());
};
useEffect(() => {

  if (!cameraReady) return;

  const timer = setInterval(() => {
    captureFrame();
  }, 3000);

  return () => clearInterval(timer);

}, [cameraReady]);
const captureFrame = async () => {

  const video = videoRef.current;
  const canvas = canvasRef.current;

  if (!video || !canvas) return;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");

  ctx.drawImage(
    video,
    0,
    0,
    canvas.width,
    canvas.height
  );

  const image =
    canvas.toDataURL("image/jpeg");

  try {

    const response =
      await analyzeWebcam(image);

    onAnalysis(response.data);

  } catch (error) {
    console.log(error);
  }

};return (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"
  >

    <div className="flex items-center gap-3 border-b border-slate-800 p-6">

      <VideoCameraIcon className="h-7 w-7 text-cyan-400" />

      <h2 className="text-xl font-bold">

        Live Camera

      </h2>

    </div>

    {cameraError ? (

      <div className="p-8 text-center text-red-400">

        {cameraError}

      </div>

    ) : (

      <>
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full rounded-b-3xl"
        />

        <canvas
          ref={canvasRef}
          className="hidden"
        />
      </>

    )}

  </motion.div>
);
}