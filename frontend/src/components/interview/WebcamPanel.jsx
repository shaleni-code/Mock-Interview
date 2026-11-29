import { useEffect, useRef, useState } from "react";

import {
    FilesetResolver,
    FaceLandmarker,
} from "@mediapipe/tasks-vision";


const WASM_PATH =
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm";


const MODEL_PATH =
    "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";


export default function WebcamPanel() {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const streamRef = useRef(null);
    const faceLandmarkerRef = useRef(null);

    const animationRef = useRef(null);

    const lastVideoTimeRef = useRef(-1);


    const [cameraError, setCameraError] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    const [cameraStarted, setCameraStarted] =
        useState(false);

    const [faceDetected, setFaceDetected] =
        useState(false);


    // =====================================================
    // INITIALIZE MEDIAPIPE
    // =====================================================

    useEffect(() => {

        let mounted = true;


        const initializeMediaPipe = async () => {

            try {

                console.log(
                    "Loading MediaPipe..."
                );


                // -----------------------------------------
                // Load MediaPipe WASM
                // -----------------------------------------

                const vision =
                    await FilesetResolver.forVisionTasks(
                        WASM_PATH
                    );


                console.log(
                    "MediaPipe WASM loaded"
                );


                // -----------------------------------------
                // Create Face Landmarker
                // -----------------------------------------

                const faceLandmarker =
                    await FaceLandmarker.createFromOptions(
                        vision,
                        {

                            baseOptions: {

                                modelAssetPath:
                                    MODEL_PATH,

                                delegate: "GPU",

                            },

                            runningMode:
                                "VIDEO",

                            numFaces: 1,

                            minFaceDetectionConfidence:
                                0.5,

                            minFacePresenceConfidence:
                                0.5,

                            minTrackingConfidence:
                                0.5,

                            outputFaceBlendshapes:
                                true,

                            outputFacialTransformationMatrixes:
                                true,

                        }
                    );


                if (!mounted) {

                    faceLandmarker.close();

                    return;

                }


                faceLandmarkerRef.current =
                    faceLandmarker;


                console.log(
                    "MediaPipe Face Landmarker initialized"
                );


                setLoading(false);


                // -----------------------------------------
                // Start Camera
                // -----------------------------------------

                await startCamera();

            }

            catch (error) {

                console.error(
                    "MediaPipe initialization error:",
                    error
                );


                if (mounted) {

                    setLoading(false);

                    setCameraError(
                        "Unable to initialize MediaPipe. Please check your internet connection and camera permission."
                    );

                }

            }

        };


        initializeMediaPipe();


        return () => {

            mounted = false;


            if (animationRef.current) {

                cancelAnimationFrame(
                    animationRef.current
                );

            }


            if (streamRef.current) {

                streamRef.current
                    .getTracks()
                    .forEach(
                        track =>
                            track.stop()
                    );

            }


            if (faceLandmarkerRef.current) {

                try {

                    faceLandmarkerRef.current.close();

                }

                catch (error) {

                    console.warn(
                        "FaceLandmarker close error:",
                        error
                    );

                }

            }

        };

    }, []);


    // =====================================================
    // START CAMERA
    // =====================================================

    const startCamera = async () => {

        try {

            setCameraError("");


            console.log(
                "Requesting camera permission..."
            );


            const stream =
                await navigator.mediaDevices.getUserMedia(
                    {
                        video: {

                            width: {
                                ideal: 1280
                            },

                            height: {
                                ideal: 720
                            },

                            facingMode:
                                "user",

                        },

                        audio: false,

                    }
                );


            streamRef.current =
                stream;


            const video =
                videoRef.current;


            if (!video) {

                return;

            }


            video.srcObject =
                stream;


            video.onloadedmetadata =
                async () => {

                    try {

                        await video.play();

                        setCameraStarted(true);

                        console.log(
                            "Camera started"
                        );


                        detectFace();

                    }

                    catch (error) {

                        console.error(
                            "Video play error:",
                            error
                        );

                    }

                };

        }

        catch (error) {

            console.error(
                "Camera error:",
                error
            );


            setCameraError(
                getCameraErrorMessage(error)
            );

        }

    };


    // =====================================================
    // CAMERA ERROR MESSAGE
    // =====================================================

    const getCameraErrorMessage =
        (error) => {

            if (
                error?.name ===
                "NotAllowedError"
            ) {

                return (
                    "Camera permission was denied. Please allow camera access in Chrome."
                );

            }


            if (
                error?.name ===
                "NotFoundError"
            ) {

                return (
                    "No camera was found on this device."
                );

            }


            if (
                error?.name ===
                "NotReadableError"
            ) {

                return (
                    "Camera is already being used by another application."
                );

            }


            return (
                "Unable to access your camera."
            );

        };


    // =====================================================
    // FACE DETECTION
    // =====================================================

    const detectFace = () => {

        const video =
            videoRef.current;


        const canvas =
            canvasRef.current;


        const faceLandmarker =
            faceLandmarkerRef.current;


        if (
            !video ||
            !canvas ||
            !faceLandmarker
        ) {

            animationRef.current =
                requestAnimationFrame(
                    detectFace
                );

            return;

        }


        if (
            video.readyState <
            HTMLMediaElement.HAVE_CURRENT_DATA
        ) {

            animationRef.current =
                requestAnimationFrame(
                    detectFace
                );

            return;

        }


        const currentTime =
            video.currentTime;


        if (
            currentTime !==
            lastVideoTimeRef.current
        ) {

            lastVideoTimeRef.current =
                currentTime;


            try {

                const results =
                    faceLandmarker.detectForVideo(
                        video,
                        performance.now()
                    );


                const faces =
                    results?.faceLandmarks || [];


                setFaceDetected(
                    faces.length > 0
                );


                drawFace(
                    canvas,
                    faces
                );

            }

            catch (error) {

                console.error(
                    "Face detection error:",
                    error
                );

            }

        }


        animationRef.current =
            requestAnimationFrame(
                detectFace
            );

    };


    // =====================================================
    // DRAW FACE LANDMARKS
    // =====================================================

    const drawFace = (
        canvas,
        faces
    ) => {

        const video =
            videoRef.current;


        if (!video) {

            return;

        }


        const ctx =
            canvas.getContext("2d");


        const width =
            video.videoWidth;


        const height =
            video.videoHeight;


        if (!width || !height) {

            return;

        }


        canvas.width =
            width;

        canvas.height =
            height;


        ctx.clearRect(
            0,
            0,
            width,
            height
        );


        if (!faces.length) {

            return;

        }


        // -----------------------------------------
        // Draw simple face points
        // -----------------------------------------

        ctx.fillStyle =
            "#22c55e";


        for (
            const face of faces
        ) {

            for (
                const point of face
            ) {

                const x =
                    point.x * width;

                const y =
                    point.y * height;


                ctx.beginPath();

                ctx.arc(
                    x,
                    y,
                    1.2,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }

        }

    };


    // =====================================================
    // STOP CAMERA
    // =====================================================

    const stopCamera = () => {

        if (streamRef.current) {

            streamRef.current
                .getTracks()
                .forEach(
                    track =>
                        track.stop()
                );

            streamRef.current =
                null;

        }


        setCameraStarted(false);


        if (animationRef.current) {

            cancelAnimationFrame(
                animationRef.current
            );

        }

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="w-full">

            <div
                className="
                    relative
                    overflow-hidden
                    rounded-2xl
                    bg-black
                    border
                    border-slate-700
                    aspect-video
                "
            >

                {/* CAMERA */}

                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="
                        absolute
                        inset-0
                        h-full
                        w-full
                        object-cover
                        scale-x-[-1]
                    "
                />


                {/* FACE LANDMARK CANVAS */}

                <canvas
                    ref={canvasRef}
                    className="
                        absolute
                        inset-0
                        h-full
                        w-full
                        pointer-events-none
                        scale-x-[-1]
                    "
                />


                {/* LOADING */}

                {loading && (

                    <div
                        className="
                            absolute
                            inset-0
                            flex
                            items-center
                            justify-center
                            bg-slate-950/90
                            text-white
                        "
                    >

                        <div className="text-center">

                            <div
                                className="
                                    mx-auto
                                    mb-4
                                    h-10
                                    w-10
                                    animate-spin
                                    rounded-full
                                    border-4
                                    border-slate-600
                                    border-t-blue-500
                                "
                            />

                            <p>
                                Loading MediaPipe...
                            </p>

                        </div>

                    </div>

                )}


                {/* ERROR */}

                {cameraError && (

                    <div
                        className="
                            absolute
                            inset-0
                            flex
                            items-center
                            justify-center
                            bg-slate-950/95
                            p-6
                            text-center
                        "
                    >

                        <div>

                            <h3
                                className="
                                    mb-3
                                    text-xl
                                    font-bold
                                    text-red-400
                                "
                            >
                                MediaPipe Error
                            </h3>


                            <p
                                className="
                                    text-slate-300
                                "
                            >
                                {cameraError}
                            </p>


                            <button
                                onClick={() =>
                                    window.location.reload()
                                }
                                className="
                                    mt-5
                                    rounded-xl
                                    bg-blue-600
                                    px-5
                                    py-3
                                    font-semibold
                                    hover:bg-blue-700
                                "
                            >
                                Retry
                            </button>

                        </div>

                    </div>

                )}


                {/* STATUS */}

                {!loading &&
                    !cameraError && (

                    <div
                        className="
                            absolute
                            left-4
                            top-4
                            flex
                            items-center
                            gap-2
                            rounded-full
                            bg-black/60
                            px-4
                            py-2
                            text-sm
                            backdrop-blur
                        "
                    >

                        <span
                            className={`
                                h-3
                                w-3
                                rounded-full
                                ${
                                    faceDetected
                                        ? "bg-green-500"
                                        : "bg-yellow-500"
                                }
                            `}
                        />

                        {faceDetected
                            ? "Face Detected"
                            : "Searching for Face..."}

                    </div>

                )}

            </div>


            {/* CAMERA CONTROLS */}

            {cameraStarted && (

                <button
                    onClick={stopCamera}
                    className="
                        mt-4
                        rounded-xl
                        bg-red-600
                        px-5
                        py-3
                        font-semibold
                        hover:bg-red-700
                    "
                >
                    Stop Camera
                </button>

            )}

        </div>

    );

}