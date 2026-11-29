import { useEffect, useState } from "react";

import {
    loadFaceDetector,
    getDetector,
} from "../services/mediapipe";

export default function useFaceAnalysis(webcamRef) {

    const [confidence, setConfidence] = useState(0);

    const [faceDetected, setFaceDetected] = useState(false);

    const [eyeContact, setEyeContact] = useState(false);

    const [smile, setSmile] = useState(false);

    useEffect(() => {

        let animationFrame;

        async function start() {

            await loadFaceDetector();

            const detector = getDetector();

            const detect = () => {

                if (

                    webcamRef.current &&
                    webcamRef.current.video.readyState === 4

                ) {

                    const result = detector.detectForVideo(

                        webcamRef.current.video,
                        performance.now()

                    );

                    if (

                        result.faceLandmarks.length > 0

                    ) {

                        setFaceDetected(true);

                        setConfidence(95);

                        setEyeContact(true);

                        setSmile(true);

                    } else {

                        setFaceDetected(false);

                        setConfidence(0);

                    }

                }

                animationFrame =
                    requestAnimationFrame(detect);

            };

            detect();

        }

        start();

        return () => {

            cancelAnimationFrame(animationFrame);

        };

    }, []);

    return {

        confidence,

        faceDetected,

        eyeContact,

        smile,

    };

}