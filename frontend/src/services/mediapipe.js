import {
    FilesetResolver,
    FaceLandmarker,
} from "@mediapipe/tasks-vision";

let detector = null;

export async function loadFaceDetector() {

    const vision = await FilesetResolver.forVisionTasks(

        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"

    );

    detector = await FaceLandmarker.createFromOptions(

        vision,

        {

            baseOptions: {

                modelAssetPath:
                    "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task",

            },

            outputFaceBlendshapes: true,

            outputFacialTransformationMatrixes: true,

            runningMode: "VIDEO",

            numFaces: 1,

        }

    );

    return detector;
}

export function getDetector() {

    return detector;

}