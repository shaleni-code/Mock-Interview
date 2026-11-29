import cv2
import math
import time
import json
import mediapipe as mp


class WebcamAnalyzer:

    # ==========================================================
    # Constructor
    # ==========================================================

    def __init__(self):

        # MediaPipe Face Mesh
        self.mp_face_mesh = mp.solutions.face_mesh

        self.face_mesh = self.mp_face_mesh.FaceMesh(
            static_image_mode=False,
            max_num_faces=1,
            refine_landmarks=True,
            min_detection_confidence=0.5,
            min_tracking_confidence=0.5,
        )

        # Drawing Utils
        self.mp_draw = mp.solutions.drawing_utils

        self.draw_spec = self.mp_draw.DrawingSpec(
            thickness=1,
            circle_radius=1,
            color=(0, 255, 255),
        )

        # Blink Detection
        self.blink_count = 0
        self.eye_closed = False
        self.EAR_THRESHOLD = 0.21

        # FPS
        self.previous_time = time.time()

        # Analysis Result
        self.analysis = self.default_analysis()
        self.start_time = time.time()

    # ==========================================================
    # Default Analysis Object
    # ==========================================================

    def default_analysis(self):

        return {
            "faceDetected": False,
            "confidence": 0,
            "eyeContact": 0,
            "posture": 0,
            "emotion": "Unknown",
            "blinkCount": self.blink_count,
            "blinkRate": 0,
            "headPose": "Unknown",
            "smile": 0,
            "feedback": [],
        }

    # ==========================================================
    # Reset
    # ==========================================================

    def reset(self):
        self.analysis = self.default_analysis()

    # ==========================================================
    # Distance Between Two Landmarks
    # ==========================================================

    def distance(self, p1, p2):

        return math.sqrt(
            (p1.x - p2.x) ** 2 +
            (p1.y - p2.y) ** 2
        )

    # ==========================================================
    # Calculate FPS
    # ==========================================================

    def calculate_fps(self):

        current = time.time()

        fps = 1 / (current - self.previous_time)

        self.previous_time = current

        return int(fps)

    # ==========================================================
    # Draw FPS
    # ==========================================================

    def draw_fps(self, frame):

        fps = self.calculate_fps()

        cv2.putText(
            frame,
            f"FPS : {fps}",
            (20, 30),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 255),
            2,
        )

    # ==========================================================
    # Draw Face Mesh
    # ==========================================================

    def draw_mesh(self, frame, face_landmarks):

        self.mp_draw.draw_landmarks(
            frame,
            face_landmarks,
            self.mp_face_mesh.FACEMESH_TESSELATION,
            self.draw_spec,
            self.draw_spec,
        )

    # ==========================================================
    # Eye Aspect Ratio
    # ==========================================================

    def calculate_EAR(self, landmarks, indexes):

        p1 = landmarks[indexes[0]]
        p2 = landmarks[indexes[1]]
        p3 = landmarks[indexes[2]]
        p4 = landmarks[indexes[3]]
        p5 = landmarks[indexes[4]]
        p6 = landmarks[indexes[5]]

        vertical1 = self.distance(p2, p6)
        vertical2 = self.distance(p3, p5)

        horizontal = self.distance(p1, p4)

        if horizontal == 0:
            return 0

        return (vertical1 + vertical2) / (2 * horizontal)

    # ==========================================================
    # Blink Detection
    # ==========================================================

    def detect_blink(self, landmarks):

        LEFT_EYE = [33, 160, 158, 133, 153, 144]
        RIGHT_EYE = [362, 385, 387, 263, 373, 380]

        leftEAR = self.calculate_EAR(
            landmarks,
            LEFT_EYE
        )

        rightEAR = self.calculate_EAR(
            landmarks,
            RIGHT_EYE
        )

        ear = (leftEAR + rightEAR) / 2

        if ear < self.EAR_THRESHOLD:

            self.eye_closed = True

        else:

            if self.eye_closed:

                self.blink_count += 1

            self.eye_closed = False

        self.analysis["blinkCount"] = self.blink_count

        return self.blink_count

    # ==========================================================
    # Blink Rate
    # ==========================================================

    def calculate_blink_rate(self):

        elapsed = time.time() - self.previous_time

        if elapsed <= 0:
            return 0

        rate = (self.blink_count / elapsed) * 60

        self.analysis["blinkRate"] = round(rate, 1)

        return self.analysis["blinkRate"]

    # ==========================================================
    # Smile Detection
    # ==========================================================

    def detect_smile(self, landmarks):

        left = landmarks[61]
        right = landmarks[291]

        upper = landmarks[13]
        lower = landmarks[14]

        width = self.distance(left, right)

        height = self.distance(upper, lower)

        ratio = width / (height + 0.0001)

        smile = min(100, int(ratio * 20))

        self.analysis["smile"] = smile

        return smile

            # ==================================================
    # Eye Contact Detection
    # ==================================================

    def detect_eye_contact(self, landmarks):
        """
        Estimate eye contact based on iris position.
        """

        try:
            left_iris = landmarks[468]
            right_iris = landmarks[473]

            eye_center = (left_iris.x + right_iris.x) / 2

            offset = abs(eye_center - 0.5)

            score = max(40, min(100, int(100 - offset * 250)))

            return score

        except Exception:
            return 50


    # ==================================================
    # Head Pose Detection
    # ==================================================

    def detect_head_pose(self, landmarks):

        nose = landmarks[1]
        left_face = landmarks[234]
        right_face = landmarks[454]

        center = (left_face.x + right_face.x) / 2

        diff = nose.x - center

        if diff > 0.06:
            self.analysis["posture"] = 70
            return "Looking Right"

        elif diff < -0.06:
            self.analysis["posture"] = 70
            return "Looking Left"

        self.analysis["posture"] = 100
        return "Straight"


    # ==================================================
    # Smile Detection
    # ==================================================

    def detect_smile(self, landmarks):

        left = landmarks[61]
        right = landmarks[291]

        upper = landmarks[13]
        lower = landmarks[14]

        width = self.distance(left, right)
        height = self.distance(upper, lower)

        ratio = width / (height + 0.001)

        smile = min(100, int(ratio * 20))

        return smile


    # ==================================================
    # Emotion Detection
    # ==================================================

    def detect_emotion(self):

        smile = self.analysis["smile"]

        if smile > 70:
            return "Happy"

        elif smile > 45:
            return "Confident"

        elif smile > 25:
            return "Neutral"

        else:
            return "Serious"


    # ==================================================
    # Confidence Score
    # ==================================================

    def calculate_confidence(self):

        confidence = calculate(

            eye=self.analysis["eyeContact"],

            emotion=self.analysis["emotion"].lower(),

            head="CENTER"
            if self.analysis["headPose"] == "Straight"
            else "LEFT",

            blink=False

        )

        return confidence


    # ==================================================
    # Blink Rate
    # ==================================================

    def calculate_blink_rate(self):

        elapsed = time.time() - self.start_time

        if elapsed <= 0:
            return 0

        rate = (self.blink_count / elapsed) * 60

        return round(rate, 1)
            # ==========================================================
    # AI Feedback
    # ==========================================================

    def feedback(self):

        tips = []

        if self.analysis["eyeContact"] < 70:
            tips.append(
                "Maintain better eye contact with the camera."
            )

        if self.analysis["posture"] < 80:
            tips.append(
                "Sit straight and keep your head centered."
            )

        if self.analysis["blinkRate"] > 25:
            tips.append(
                "Reduce excessive blinking."
            )

        if self.analysis["smile"] < 30:
            tips.append(
                "Smile naturally while answering."
            )

        if self.analysis["confidence"] < 70:
            tips.append(
                "Speak more confidently."
            )

        if len(tips) == 0:

            tips.append(
                "Excellent interview performance."
            )

        return tips


    # ==========================================================
    # Draw Complete Dashboard
    # ==========================================================

    def draw_dashboard(self, frame):

        cv2.putText(
            frame,
            f"Confidence : {self.analysis['confidence']}%",
            (20, 40),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 0),
            2,
        )

        cv2.putText(
            frame,
            f"Eye Contact : {self.analysis['eyeContact']}%",
            (20, 75),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 255, 0),
            2,
        )

        cv2.putText(
            frame,
            f"Posture : {self.analysis['posture']}%",
            (20, 110),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 255),
            2,
        )

        cv2.putText(
            frame,
            f"Head : {self.analysis['headPose']}",
            (20, 145),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 0, 255),
            2,
        )

        cv2.putText(
            frame,
            f"Emotion : {self.analysis['emotion']}",
            (20, 180),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 0),
            2,
        )

        cv2.putText(
            frame,
            f"Smile : {self.analysis['smile']}%",
            (20, 215),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 255, 0),
            2,
        )

        cv2.putText(
            frame,
            f"Blinks : {self.analysis['blinkCount']}",
            (20, 250),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 150, 0),
            2,
        )

        cv2.putText(
            frame,
            f"Blink Rate : {self.analysis['blinkRate']}/min",
            (20, 285),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 150, 255),
            2,
        )


    # ==========================================================
    # Main Analysis Function
    # ==========================================================

    def analyze_frame(self, frame):

        frame = cv2.flip(frame, 1)

        rgb = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        results = self.face_mesh.process(rgb)

        self.analysis = self.default_analysis()

        if not results.multi_face_landmarks:

            self.draw_fps(frame)

            return frame, self.analysis

        face = results.multi_face_landmarks[0]

        landmarks = face.landmark

        self.mp_draw.draw_landmarks(

            frame,

            face,

            self.mp_face_mesh.FACEMESH_TESSELATION,

            self.draw_spec,

            self.draw_spec,

        )

        self.analysis["faceDetected"] = True

        self.analysis["blinkCount"] = self.detect_blink(
            landmarks
        )

        self.analysis["blinkRate"] = self.calculate_blink_rate()

        self.analysis["eyeContact"] = self.detect_eye_contact(
            landmarks
        )

        self.analysis["headPose"] = self.detect_head_pose(
            landmarks
        )

        self.analysis["smile"] = self.detect_smile(
            landmarks
        )

        self.analysis["emotion"] = self.detect_emotion()

        self.analysis["confidence"] = self.calculate_confidence()

        self.analysis["feedback"] = self.feedback()

        self.draw_dashboard(frame)

        self.draw_fps(frame)

        return frame, self.analysis
            # ==========================================================
    # Main Frame Analysis
    # ==========================================================

    def analyze_frame(self, frame):
        """
        Main function called by Flask route.
        Returns complete AI analysis dictionary.
        """

        frame = cv2.flip(frame, 1)

        rgb = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        results = self.face_mesh.process(rgb)

        self.analysis = self.default_analysis()

        if not results.multi_face_landmarks:
            return self.analysis

        self.analysis["faceDetected"] = True

        face = results.multi_face_landmarks[0]

        landmarks = face.landmark

        # ------------------------------------------
        # Blink Detection
        # ------------------------------------------

        self.analysis["blinkCount"] = self.detect_blink(
            landmarks
        )

        # ------------------------------------------
        # Eye Contact
        # ------------------------------------------

        self.analysis["eyeContact"] = self.detect_eye_contact(
            landmarks
        )

        # ------------------------------------------
        # Smile
        # ------------------------------------------

        self.analysis["smile"] = self.detect_smile(
            landmarks
        )

        # ------------------------------------------
        # Head Pose
        # ------------------------------------------

        self.analysis["headPose"] = self.detect_head_pose(
            landmarks
        )

        # ------------------------------------------
        # Posture Score
        # ------------------------------------------

        if self.analysis["headPose"] == "Straight":
            self.analysis["posture"] = 100

        elif self.analysis["headPose"] in [
            "Looking Left",
            "Looking Right",
        ]:
            self.analysis["posture"] = 75

        else:
            self.analysis["posture"] = 60

        # ------------------------------------------
        # Emotion Detection
        # ------------------------------------------

        if self.analysis["smile"] > 75:

            self.analysis["emotion"] = "Happy"

        elif self.analysis["smile"] > 45:

            self.analysis["emotion"] = "Confident"

        elif self.analysis["smile"] > 25:

            self.analysis["emotion"] = "Neutral"

        else:

            self.analysis["emotion"] = "Serious"

        # ------------------------------------------
        # Blink Rate
        # ------------------------------------------

        elapsed = time.time() - self.start_time

        if elapsed > 0:

            self.analysis["blinkRate"] = round(
                self.analysis["blinkCount"] /
                elapsed *
                60,
                1
            )

        # ------------------------------------------
        # Confidence Score
        # ------------------------------------------

        self.analysis["confidence"] = calculate(

            eye=self.analysis["eyeContact"],

            emotion=self.analysis["emotion"].lower(),

            head=(
                "CENTER"
                if self.analysis["headPose"] == "Straight"
                else "SIDE"
            ),

            blink=(
                self.analysis["blinkCount"] > 15
            )

        )

        # ------------------------------------------
        # Feedback
        # ------------------------------------------

        self.analysis["feedback"] = self.feedback()

        return self.analysis

