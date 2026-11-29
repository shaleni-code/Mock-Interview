from flask import Blueprint, request, jsonify

import cv2
import base64
import numpy as np


# IMPORTANT:
# Because we run python app.py from backend folder
from backend.webcam_analyzer import WebcamAnalyzer




analysis_bp = Blueprint(

    "analysis",

    __name__

)



# Initialize Analyzer

analyzer = WebcamAnalyzer()




# =====================================
# Analyze Webcam Image
# =====================================

@analysis_bp.route(

    "/analyze",

    methods=["POST"]

)

def analyze():


    try:


        data = request.get_json()



        if not data:

            return jsonify({

                "error":"No data received"

            }),400




        if "image" not in data:


            return jsonify({

                "error":"Image missing"

            }),400




        image = data["image"]




        # Remove base64 prefix

        if "," in image:


            image = image.split(",")[1]





        image_bytes = base64.b64decode(

            image

        )




        np_array = np.frombuffer(

            image_bytes,

            np.uint8

        )




        frame = cv2.imdecode(

            np_array,

            cv2.IMREAD_COLOR

        )




        if frame is None:


            return jsonify({

                "error":"Cannot decode image"

            }),400




        result = analyzer.analyze_frame(

            frame

        )




        return jsonify(result)




    except Exception as e:


        return jsonify({

            "error":str(e)

        }),500







# =====================================
# Get Latest Analysis
# =====================================


@analysis_bp.route(

    "/results",

    methods=["GET"]

)

def results():


    return jsonify(

        analyzer.analysis

    )

