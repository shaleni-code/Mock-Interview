import librosa
import numpy as np


class VoiceAnalyzer:

    # ==========================================
    # Analyze Voice
    # ==========================================

    def analyze(self, file_path):

        try:

            y, sr = librosa.load(
                file_path,
                sr=None
            )

            duration = librosa.get_duration(
                y=y,
                sr=sr
            )

            # Volume analysis
            rms = librosa.feature.rms(
                y=y
            )[0]

            volume = float(
                np.mean(rms)
            )


            # Pitch analysis

            pitch = librosa.yin(
                y,
                fmin=80,
                fmax=400
            )


            avg_pitch = float(
                np.mean(pitch)
            )


            # Speaking rate

            zcr = librosa.feature.zero_crossing_rate(
                y
            )[0]


            speaking_rate = float(
                np.mean(zcr) * 1000
            )


            emotion = self.detect_emotion(
                avg_pitch,
                volume
            )


            confidence = self.calculate_confidence(
                avg_pitch,
                volume
            )


            return {

                "duration": round(
                    duration,
                    2
                ),

                "volume": round(
                    volume * 100,
                    2
                ),

                "pitch": round(
                    avg_pitch,
                    2
                ),

                "speakingRate": round(
                    speaking_rate,
                    2
                ),

                "emotion": emotion,

                "confidence": confidence

            }


        except Exception as e:

            return {

                "error": str(e)

            }


    # ==========================================
    # Detect Emotion
    # ==========================================

    def detect_emotion(
        self,
        pitch,
        volume
    ):

        if volume < 0.03:

            return "Nervous"


        if pitch > 250:

            return "Excited"


        if pitch < 120:

            return "Calm"


        return "Confident"



    # ==========================================
    # Calculate Confidence
    # ==========================================

    def calculate_confidence(
        self,
        pitch,
        volume
    ):

        score = 90


        if volume < 0.03:

            score -= 15


        if pitch > 280:

            score -= 8


        if pitch < 90:

            score -= 8


        return max(
            40,
            min(score, 100)
        )

