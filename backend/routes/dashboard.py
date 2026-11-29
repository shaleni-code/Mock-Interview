from flask import Blueprint, jsonify


dashboard_bp = Blueprint(
    "dashboard",
    __name__
)


@dashboard_bp.route(
    "/dashboard",
    methods=["GET"]
)
def dashboard():

    return jsonify({

        "stats": {

            "interviews": 12,

            "averageScore": 82,

            "bestScore": 94,

            "totalTime": "6h 42m"

        },


        "performance": [

            {
                "name": "Interview 1",
                "score": 68
            },

            {
                "name": "Interview 2",
                "score": 73
            },

            {
                "name": "Interview 3",
                "score": 76
            },

            {
                "name": "Interview 4",
                "score": 81
            },

            {
                "name": "Interview 5",
                "score": 86
            },

            {
                "name": "Interview 6",
                "score": 91
            }

        ],


        "analysis": {

            "confidence": 86,

            "eyeContact": 79,

            "speech": 84,

            "emotion": 88

        },


        "interviews": [

            {
                "id": 1,
                "role": "React Developer",
                "score": 91,
                "date": "Today",
                "status": "Good"
            },

            {
                "id": 2,
                "role": "Python Developer",
                "score": 84,
                "date": "Yesterday",
                "status": "Good"
            }

        ]

    })

