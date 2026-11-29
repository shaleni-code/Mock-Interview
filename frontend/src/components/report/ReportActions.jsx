import {
    ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";


export default function ReportActions({
    report = {},
}) {

    // ==========================================
    // SAFE REPORT DATA
    // ==========================================

    const safeReport =
        report && typeof report === "object"
            ? report
            : {};


    const questions =
        Array.isArray(safeReport.questions)
            ? safeReport.questions
            : [];


    // ==========================================
    // DOWNLOAD PDF
    // ==========================================

    const downloadPDF = () => {

        try {

            console.log(
                "Downloading report:",
                safeReport
            );


            // --------------------------------------
            // Create printable HTML
            // --------------------------------------

            let questionsHTML = "";


            questions.forEach(
                (item, index) => {

                    const question =
                        item?.question ||
                        `Question ${index + 1}`;

                    const answer =
                        item?.answer ||
                        item?.response ||
                        "No answer provided";

                    const score =
                        item?.score ??
                        item?.question_score ??
                        "-";


                    questionsHTML += `

                        <div class="question">

                            <h3>
                                Question ${index + 1}
                            </h3>

                            <p>
                                <strong>Question:</strong>
                                ${escapeHTML(question)}
                            </p>

                            <p>
                                <strong>Answer:</strong>
                                ${escapeHTML(answer)}
                            </p>

                            <p>
                                <strong>Score:</strong>
                                ${escapeHTML(String(score))}
                            </p>

                        </div>

                    `;

                }
            );


            // --------------------------------------
            // Report values
            // --------------------------------------

            const overallScore =
                safeReport.overall_score ??
                safeReport.score ??
                0;


            const communicationScore =
                safeReport.communication_score ??
                0;


            const technicalScore =
                safeReport.technical_score ??
                0;


            const confidenceScore =
                safeReport.confidence_score ??
                0;


            const strengths =
                Array.isArray(
                    safeReport.strengths
                )
                    ? safeReport.strengths
                    : [];


            const recommendations =
                Array.isArray(
                    safeReport.recommendations
                )
                    ? safeReport.recommendations
                    : [];


            // --------------------------------------
            // Strength HTML
            // --------------------------------------

            const strengthsHTML =
                strengths.length > 0

                    ? strengths
                        .map(
                            (item) => {

                                const text =
                                    typeof item ===
                                    "string"
                                        ? item
                                        : (
                                            item?.title ||
                                            item?.name ||
                                            item?.description ||
                                            "Strength"
                                        );

                                return `
                                    <li>
                                        ${escapeHTML(text)}
                                    </li>
                                `;

                            }
                        )
                        .join("")

                    : "<li>No strengths provided.</li>";


            // --------------------------------------
            // Recommendation HTML
            // --------------------------------------

            const recommendationsHTML =
                recommendations.length > 0

                    ? recommendations
                        .map(
                            (item) => {

                                const text =
                                    typeof item ===
                                    "string"
                                        ? item
                                        : (
                                            item?.title ||
                                            item?.name ||
                                            item?.description ||
                                            "Recommendation"
                                        );

                                return `
                                    <li>
                                        ${escapeHTML(text)}
                                    </li>
                                `;

                            }
                        )
                        .join("")

                    : "<li>No recommendations provided.</li>";


            // --------------------------------------
            // Complete document
            // --------------------------------------

            const html = `

                <!DOCTYPE html>

                <html>

                <head>

                    <meta charset="UTF-8">

                    <title>
                        AI Interview Report
                    </title>


                    <style>

                        body {

                            font-family:
                                Arial,
                                sans-serif;

                            padding: 40px;

                            color: #111827;

                            line-height: 1.6;

                        }


                        h1 {

                            font-size: 32px;

                            margin-bottom: 30px;

                        }


                        h2 {

                            margin-top: 30px;

                            border-bottom:
                                2px solid #e5e7eb;

                            padding-bottom: 8px;

                        }


                        .score {

                            font-size: 28px;

                            font-weight: bold;

                            margin: 20px 0;

                        }


                        .scores {

                            display: grid;

                            grid-template-columns:
                                repeat(3, 1fr);

                            gap: 15px;

                            margin: 20px 0;

                        }


                        .score-box {

                            border:
                                1px solid #ddd;

                            padding: 15px;

                            border-radius: 8px;

                        }


                        .question {

                            border:
                                1px solid #ddd;

                            padding: 20px;

                            margin: 15px 0;

                            border-radius: 8px;

                        }


                        ul {

                            padding-left: 25px;

                        }


                        @media print {

                            body {

                                padding: 20px;

                            }

                        }

                    </style>

                </head>


                <body>


                    <h1>
                        AI Mock Interview Report
                    </h1>


                    <div class="score">

                        Overall Score:
                        ${escapeHTML(
                            String(overallScore)
                        )}

                    </div>


                    <div class="scores">

                        <div class="score-box">

                            <strong>
                                Communication
                            </strong>

                            <br />

                            ${escapeHTML(
                                String(
                                    communicationScore
                                )
                            )}

                        </div>


                        <div class="score-box">

                            <strong>
                                Technical
                            </strong>

                            <br />

                            ${escapeHTML(
                                String(
                                    technicalScore
                                )
                            )}

                        </div>


                        <div class="score-box">

                            <strong>
                                Confidence
                            </strong>

                            <br />

                            ${escapeHTML(
                                String(
                                    confidenceScore
                                )
                            )}

                        </div>

                    </div>


                    <h2>
                        Strengths
                    </h2>


                    <ul>

                        ${strengthsHTML}

                    </ul>


                    <h2>
                        Recommendations
                    </h2>


                    <ul>

                        ${recommendationsHTML}

                    </ul>


                    <h2>
                        Questions & Answers
                    </h2>


                    ${
                        questionsHTML ||
                        "<p>No question data available.</p>"
                    }


                </body>

                </html>

            `;


            // --------------------------------------
            // Open print window
            // --------------------------------------

            const printWindow =
                window.open(
                    "",
                    "_blank"
                );


            if (!printWindow) {

                throw new Error(
                    "Popup blocked. Please allow popups for this website."
                );

            }


            printWindow.document.open();

            printWindow.document.write(
                html
            );

            printWindow.document.close();


            printWindow.onload = () => {

                printWindow.focus();

                printWindow.print();

            };

        }

        catch (error) {

            console.error(
                "PDF DOWNLOAD ERROR:",
                error
            );

            alert(
                error.message ||
                "Unable to generate report."
            );

        }

    };


    return (

        <div
            className="
                flex
                flex-wrap
                gap-4
            "
        >

            <button
                onClick={downloadPDF}
                className="
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-blue-600
                    px-6
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-blue-700
                "
            >

                <ArrowDownTrayIcon
                    className="h-5 w-5"
                />

                Download Report

            </button>

        </div>

    );

}


// ======================================================
// ESCAPE HTML
// Prevent report text from breaking generated HTML
// ======================================================

function escapeHTML(value) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}