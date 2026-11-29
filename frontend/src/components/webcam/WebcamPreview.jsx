import Webcam from "react-webcam";
import { useRef } from "react";

export default function WebcamPreview({ webcamRef }) {

    return (

        <div className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-700">

            <Webcam
                ref={webcamRef}
                mirrored
                audio={false}
                screenshotFormat="image/jpeg"
                className="w-full h-full object-cover"
                videoConstraints={{
                    width: 1280,
                    height: 720,
                    facingMode: "user",
                }}
            />

        </div>

    );

}