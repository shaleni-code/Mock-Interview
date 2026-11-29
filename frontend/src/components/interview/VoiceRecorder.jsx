import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  MicrophoneIcon,
  StopIcon,
} from "@heroicons/react/24/outline";
import { analyzeVoice } from "../../api/voice";

export default function VoiceRecorder({
  onAnalysis,
  onTranscript,
}) {

  const recorderRef = useRef(null);

  const chunksRef = useRef([]);

  const [recording, setRecording] = useState(false);

  const [loading, setLoading] = useState(false);
  const startRecording = async () => {

  try {

    const stream =
      await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

    const recorder =
      new MediaRecorder(stream);

    recorderRef.current = recorder;

    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      chunksRef.current.push(event.data);
    };

    recorder.onstop = uploadAudio;

    recorder.start();

    setRecording(true);

  } catch (error) {

    console.error(error);

    alert("Unable to access microphone.");

  }

};const stopRecording = () => {

  if (!recorderRef.current) return;

  recorderRef.current.stop();

  recorderRef.current.stream
    .getTracks()
    .forEach(track => track.stop());

  setRecording(false);

};const uploadAudio = async () => {

  setLoading(true);

  try {

    const blob =
      new Blob(chunksRef.current, {
        type: "audio/wav",
      });

    const file =
      new File(
        [blob],
        "answer.wav",
        {
          type: "audio/wav",
        }
      );

    const response =
      await analyzeVoice(file);

    onAnalysis(response.data);

  } catch (error) {

    console.log(error);

  }

  setLoading(false);

};return (

<motion.div
initial={{opacity:0}}
animate={{opacity:1}}
className="rounded-3xl border border-slate-800 bg-slate-900 p-8"
>

<h2 className="text-2xl font-bold">

Voice AI

</h2>

<p className="mt-2 text-slate-400">

Real-time speech analysis

</p>

<div className="mt-8 flex gap-4">

<button

onClick={startRecording}

disabled={recording}

className="rounded-xl bg-green-500 px-6 py-3 font-semibold"

>

<MicrophoneIcon className="inline h-5 w-5 mr-2"/>

Start

</button>

<button

onClick={stopRecording}

disabled={!recording}

className="rounded-xl bg-red-500 px-6 py-3 font-semibold"

>

<StopIcon className="inline h-5 w-5 mr-2"/>

Stop

</button>

</div>

{loading && (

<p className="mt-6 text-cyan-400">

Analyzing voice...

</p>

)}

</motion.div>

);
}