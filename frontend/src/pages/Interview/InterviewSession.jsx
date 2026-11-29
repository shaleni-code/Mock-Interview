import {
    useEffect,
    useState,
    useRef
} from "react";

import {
    useLocation,
    useNavigate
} from "react-router-dom";

import {
    motion
} from "framer-motion";

import toast from "react-hot-toast";

import {
    MicrophoneIcon,
    VideoCameraIcon,
    ArrowLeftIcon,
    ArrowRightIcon,
    StopIcon
} from "@heroicons/react/24/outline";

import {
    submitAnswer,
    finishInterview
} from "../../api/interview";

import WebcamPanel from "../../components/interview/WebcamPanel";


export default function InterviewSession() {

    const location = useLocation();
    const navigate = useNavigate();

    const recognitionRef = useRef(null);


    // ==========================================================
    // INTERVIEW ID
    // ==========================================================

    const interviewId =
        location.state?.interviewId ||
        localStorage.getItem("interviewId");


    // ==========================================================
    // STATES
    // ==========================================================

    const [questions, setQuestions] = useState([]);

    const [currentQuestion, setCurrentQuestion] =
        useState(0);

    const [answers, setAnswers] =
        useState([]);

    const [transcript, setTranscript] =
        useState("");

    const [started, setStarted] =
        useState(false);

    const [loading, setLoading] =
        useState(false);


    // ==========================================================
    // LOAD QUESTIONS
    // ==========================================================

    useEffect(() => {

        console.log(
            "Interview State:",
            location.state
        );


        // ------------------------------------------------------
        // Questions from navigation state
        // ------------------------------------------------------

        if (location.state?.questions) {

            const loadedQuestions =
                location.state.questions;

            setQuestions(
                loadedQuestions
            );

            localStorage.setItem(
                "questions",
                JSON.stringify(
                    loadedQuestions
                )
            );

            return;
        }


        // ------------------------------------------------------
        // Questions from localStorage
        // ------------------------------------------------------

        try {

            const saved =
                JSON.parse(
                    localStorage.getItem(
                        "questions"
                    )
                );


            if (Array.isArray(saved)) {

                setQuestions(saved);

            }

        } catch (error) {

            console.error(
                "Unable to load questions:",
                error
            );

        }

    }, [location]);


    // ==========================================================
    // SPEECH RECOGNITION
    // ==========================================================

    useEffect(() => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;


        if (!SpeechRecognition) {

            console.warn(
                "Speech Recognition is not supported."
            );

            return;

        }


        const recognition =
            new SpeechRecognition();


        recognition.lang =
            "en-US";

        recognition.continuous =
            true;

        recognition.interimResults =
            true;


        recognition.onresult = (event) => {

            let text = "";


            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                text +=
                    event.results[i][0].transcript;

            }


            setTranscript(text);

        };


        recognition.onerror = (event) => {

            console.error(
                "Speech Recognition Error:",
                event.error
            );

        };


        recognition.onend = () => {

            console.log(
                "Speech recognition ended."
            );

        };


        recognitionRef.current =
            recognition;


        // ------------------------------------------------------
        // Cleanup
        // ------------------------------------------------------

        return () => {

            try {

                recognition.stop();

            } catch (error) {

                // Ignore stop errors

            }

            recognitionRef.current =
                null;

        };

    }, []);


    // ==========================================================
    // START ANSWER
    // ==========================================================

    const handleStartInterview = () => {

        if (!recognitionRef.current) {

            toast.error(
                "Speech recognition is not supported in this browser."
            );

            return;

        }


        setStarted(true);

        setTranscript("");


        try {

            recognitionRef.current.start();

            toast.success(
                "Answer recording started"
            );

        } catch (error) {

            console.log(
                "Recognition already running."
            );

        }

    };


    // ==========================================================
    // STOP ANSWER
    // ==========================================================

    const handleStopAnswer = () => {

        try {

            recognitionRef.current?.stop();

        } catch (error) {

            console.error(
                "Stop recognition error:",
                error
            );

        }

        setStarted(false);

        toast.success(
            "Answer recording stopped"
        );

    };


    // ==========================================================
    // SAVE CURRENT ANSWER LOCALLY
    // ==========================================================

    const saveCurrentAnswer = () => {

        if (!questions[currentQuestion]) {

            return answers;

        }


        const currentAnswer = {

            questionId:
                questions[currentQuestion]?.id,

            question:
                questions[currentQuestion]?.question,

            answer:
                transcript.trim()

        };


        const updatedAnswers = [
            ...answers
        ];


        updatedAnswers[currentQuestion] =
            currentAnswer;


        setAnswers(
            updatedAnswers
        );


        console.log(
            "Saved answer:",
            currentAnswer
        );


        return updatedAnswers;

    };


    // ==========================================================
    // SUBMIT ANSWER TO BACKEND
    // ==========================================================

    const submitCurrentAnswer = async (
        answerData
    ) => {

        try {

            if (
                !answerData?.questionId ||
                !answerData?.answer
            ) {

                console.log(
                    "Answer not submitted because it is empty."
                );

                return;

            }


            const response =
                await submitAnswer({

                    interview_id:
                        interviewId,

                    question_id:
                        answerData.questionId,

                    question:
                        answerData.question,

                    answer:
                        answerData.answer

                });


            console.log(
                "Answer submitted:",
                response
            );

        } catch (error) {

            console.error(
                "SUBMIT ANSWER ERROR:",
                error
            );

            toast.error(
                "Unable to submit answer."
            );

        }

    };


    // ==========================================================
    // NEXT QUESTION
    // ==========================================================

    const nextQuestion = async () => {

        const updatedAnswers =
            saveCurrentAnswer();


        const currentAnswer =
            updatedAnswers[currentQuestion];


        // Submit answer to backend
        await submitCurrentAnswer(
            currentAnswer
        );


        setTranscript("");

        setStarted(false);


        if (
            currentQuestion <
            questions.length - 1
        ) {

            setCurrentQuestion(
                prev => prev + 1
            );

        } else {

            toast.success(
                "All questions completed"
            );

        }

    };


    // ==========================================================
    // PREVIOUS QUESTION
    // ==========================================================

    const previousQuestion = () => {

        if (
            currentQuestion > 0
        ) {

            // Save current answer
            saveCurrentAnswer();


            setCurrentQuestion(
                prev => prev - 1
            );


            // Load previous answer
            const previousAnswer =
                answers[currentQuestion - 1];


            setTranscript(
                previousAnswer?.answer || ""
            );

        }

    };


    // ==========================================================
    // FINISH INTERVIEW
    // ==========================================================

    const handleFinish = async () => {

        // Prevent multiple clicks
        if (loading) {

            return;

        }


        try {

            setLoading(true);


            console.log(
                "======================================"
            );

            console.log(
                "FINISHING INTERVIEW"
            );

            console.log(
                "Interview ID:",
                interviewId
            );


            // --------------------------------------------------
            // Validate Interview ID
            // --------------------------------------------------

            if (!interviewId) {

                throw new Error(
                    "Interview ID is missing."
                );

            }


            // --------------------------------------------------
            // Stop speech recognition
            // --------------------------------------------------

            try {

                recognitionRef.current?.stop();

            } catch (error) {

                console.log(
                    "Speech recognition already stopped."
                );

            }


            setStarted(false);


            // --------------------------------------------------
            // Save final answer
            // --------------------------------------------------

            const updatedAnswers =
                saveCurrentAnswer();


            console.log(
                "Final answers:",
                updatedAnswers
            );


            // --------------------------------------------------
            // Submit final answer
            // --------------------------------------------------

            const finalAnswer =
                updatedAnswers[currentQuestion];


            if (
                finalAnswer?.questionId &&
                finalAnswer?.answer
            ) {

                await submitCurrentAnswer(
                    finalAnswer
                );

            }


            // --------------------------------------------------
            // Call finish interview API
            // --------------------------------------------------

            console.log(
                "Calling finishInterview API..."
            );


            const result =
                await finishInterview(
                    interviewId
                );


            console.log(
                "Finish Interview Response:",
                result
            );


            // --------------------------------------------------
            // Validate backend response
            // --------------------------------------------------

            if (
                !result ||
                result.success === false
            ) {

                throw new Error(
                    result?.message ||
                    "Unable to finish interview."
                );

            }


            // --------------------------------------------------
            // Get report
            // --------------------------------------------------

            const report =
                result.report;


            console.log(
                "Interview Report:",
                report
            );


            // --------------------------------------------------
            // Save report to localStorage
            // --------------------------------------------------

            if (report) {

                localStorage.setItem(
                    "interviewReport",
                    JSON.stringify(report)
                );

            }


            // --------------------------------------------------
            // Save interview ID
            // --------------------------------------------------

            localStorage.setItem(
                "completedInterviewId",
                String(interviewId)
            );


            // Keep interview ID too
            localStorage.setItem(
                "interviewId",
                String(interviewId)
            );


            // --------------------------------------------------
            // Save answers
            // --------------------------------------------------

            localStorage.setItem(
                "interviewAnswers",
                JSON.stringify(
                    updatedAnswers
                )
            );


            // --------------------------------------------------
            // Navigate to result page
            // --------------------------------------------------

            console.log(
                "Navigating to result page..."
            );


            navigate(
                "/interview/result",
                {
                    replace: true,

                    state: {

                        report:
                            report,

                        interviewId:
                            interviewId,

                        answers:
                            updatedAnswers

                    }

                }
            );


            toast.success(
                "Interview completed successfully!"
            );


        } catch (error) {

            console.error(
                "======================================"
            );

            console.error(
                "FINISH INTERVIEW ERROR:",
                error
            );

            console.error(
                "======================================"
            );


            toast.error(
                error?.message ||
                "Unable to finish interview."
            );


        } finally {

            setLoading(false);

        }

    };


    // ==========================================================
    // NO QUESTIONS
    // ==========================================================

    if (
        questions.length === 0
    ) {

        return (

            <div
                className="
                    min-h-screen
                    bg-slate-950
                    text-white
                    flex
                    items-center
                    justify-center
                    p-10
                "
            >

                <div
                    className="
                        text-center
                        rounded-3xl
                        bg-slate-900
                        border
                        border-slate-700
                        p-10
                    "
                >

                    <h1
                        className="
                            text-3xl
                            font-bold
                            mb-4
                        "
                    >

                        No Questions Found

                    </h1>


                    <p
                        className="
                            text-slate-400
                            mb-6
                        "
                    >

                        Please start the interview again.

                    </p>


                    <button
                        onClick={() =>
                            navigate(
                                "/interview-setup"
                            )
                        }
                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            px-6
                            py-3
                            rounded-xl
                            font-semibold
                        "
                    >

                        Back to Interview Setup

                    </button>

                </div>

            </div>

        );

    }


    // ==========================================================
    // CURRENT QUESTION
    // ==========================================================

    const currentQuestionData =
        questions[currentQuestion];


    // ==========================================================
    // UI
    // ==========================================================

    return (

        <div
            className="
                min-h-screen
                bg-slate-950
                text-white
                p-6
                md:p-10
            "
        >

            <motion.div

                initial={{
                    opacity: 0,
                    y: 20
                }}

                animate={{
                    opacity: 1,
                    y: 0
                }}

                className="
                    max-w-6xl
                    mx-auto
                    rounded-3xl
                    bg-slate-900
                    border
                    border-slate-700
                    p-6
                    md:p-10
                "

            >

                {/* ==================================================
                    HEADER
                ================================================== */}

                <div
                    className="
                        flex
                        flex-col
                        md:flex-row
                        md:items-center
                        md:justify-between
                        gap-4
                        mb-8
                    "
                >

                    <div>

                        <h1
                            className="
                                text-3xl
                                md:text-4xl
                                font-bold
                            "
                        >

                            AI Interview Session

                        </h1>


                        <p
                            className="
                                text-slate-400
                                mt-2
                            "
                        >

                            Interview ID: {interviewId}

                        </p>

                    </div>


                    <div
                        className="
                            rounded-xl
                            bg-slate-800
                            px-4
                            py-2
                        "
                    >

                        Question{" "}

                        <span
                            className="
                                font-bold
                            "
                        >

                            {currentQuestion + 1}

                        </span>

                        {" "}of{" "}

                        <span
                            className="
                                font-bold
                            "
                        >

                            {questions.length}

                        </span>

                    </div>

                </div>


                {/* ==================================================
                    QUESTION
                ================================================== */}

                <div
                    className="
                        mb-8
                        rounded-2xl
                        bg-slate-800
                        p-6
                    "
                >

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                            mb-4
                        "
                    >

                        <div
                            className="
                                h-10
                                w-10
                                rounded-full
                                bg-blue-600
                                flex
                                items-center
                                justify-center
                                font-bold
                            "
                        >

                            {currentQuestion + 1}

                        </div>


                        <h2
                            className="
                                text-xl
                                md:text-2xl
                                font-bold
                            "
                        >

                            Interview Question

                        </h2>

                    </div>


                    <p
                        className="
                            text-lg
                            leading-8
                            text-slate-200
                        "
                    >

                        {currentQuestionData?.question}

                    </p>

                </div>


                {/* ==================================================
                    WEBCAM
                ================================================== */}

                <div
                    className="
                        mb-8
                    "
                >

                    <WebcamPanel />

                </div>


                {/* ==================================================
                    SPEECH CONTROLS
                ================================================== */}

                <div
                    className="
                        flex
                        flex-wrap
                        gap-4
                        mb-8
                    "
                >

                    <button

                        onClick={
                            handleStartInterview
                        }

                        disabled={loading}

                        className="
                            flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-green-600
                            hover:bg-green-700
                            disabled:opacity-50
                            px-6
                            py-3
                            font-semibold
                        "

                    >

                        <MicrophoneIcon
                            className="h-6 w-6"
                        />

                        {started
                            ? "Recording..."
                            : "Start Answer"
                        }

                    </button>


                    <button

                        onClick={
                            handleStopAnswer
                        }

                        disabled={
                            !started ||
                            loading
                        }

                        className="
                            flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-red-600
                            hover:bg-red-700
                            disabled:opacity-50
                            px-6
                            py-3
                            font-semibold
                        "

                    >

                        <StopIcon
                            className="h-6 w-6"
                        />

                        Stop

                    </button>

                </div>


                {/* ==================================================
                    TRANSCRIPT
                ================================================== */}

                <div
                    className="
                        rounded-2xl
                        bg-slate-800
                        border
                        border-slate-700
                        p-6
                        mb-8
                    "
                >

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                            mb-4
                        "
                    >

                        <MicrophoneIcon
                            className="
                                h-6
                                w-6
                                text-blue-400
                            "
                        />

                        <h3
                            className="
                                text-xl
                                font-bold
                            "
                        >

                            Your Answer

                        </h3>

                    </div>


                    <div
                        className="
                            min-h-[120px]
                            rounded-xl
                            bg-slate-900
                            p-5
                            text-slate-300
                        "
                    >

                        {transcript
                            ? transcript
                            : "Speak your answer..."
                        }

                    </div>

                </div>


                {/* ==================================================
                    QUESTION NAVIGATION
                ================================================== */}

                <div
                    className="
                        flex
                        flex-col
                        sm:flex-row
                        justify-between
                        gap-4
                    "
                >

                    <button

                        onClick={
                            previousQuestion
                        }

                        disabled={
                            currentQuestion === 0 ||
                            loading
                        }

                        className="
                            flex
                            items-center
                            justify-center
                            gap-2
                            bg-slate-700
                            hover:bg-slate-600
                            disabled:opacity-40
                            px-6
                            py-3
                            rounded-xl
                            font-semibold
                        "

                    >

                        <ArrowLeftIcon
                            className="h-5 w-5"
                        />

                        Previous

                    </button>


                    <button

                        onClick={
                            nextQuestion
                        }

                        disabled={loading}

                        className="
                            flex
                            items-center
                            justify-center
                            gap-2
                            bg-blue-600
                            hover:bg-blue-700
                            disabled:opacity-50
                            px-6
                            py-3
                            rounded-xl
                            font-semibold
                        "

                    >

                        {currentQuestion <
                        questions.length - 1
                            ? "Next Question"
                            : "Complete Questions"
                        }


                        <ArrowRightIcon
                            className="h-5 w-5"
                        />

                    </button>

                </div>


                {/* ==================================================
                    FINISH INTERVIEW
                ================================================== */}

                <button

                    onClick={
                        handleFinish
                    }

                    disabled={loading}

                    className="
                        mt-8
                        w-full
                        bg-purple-600
                        hover:bg-purple-700
                        disabled:bg-purple-900
                        disabled:cursor-not-allowed
                        rounded-xl
                        py-4
                        font-bold
                        text-lg
                        transition
                    "

                >

                    {loading
                        ? "Finishing Interview..."
                        : "Finish Interview"
                    }

                </button>


            </motion.div>

        </div>

    );

}