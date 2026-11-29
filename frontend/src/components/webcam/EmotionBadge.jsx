export default function EmotionBadge({ emotion }) {

    const colors = {
        Happy: "bg-green-500",
        Neutral: "bg-cyan-500",
        Sad: "bg-yellow-500",
        Angry: "bg-red-500",
        Surprised: "bg-purple-500",
        Fear: "bg-orange-500",
        Unknown: "bg-slate-600",
    };

    return (

        <div className="rounded-3xl bg-slate-900 p-6">

            <h2 className="text-xl font-bold">
                Emotion
            </h2>

            <div className="mt-8 flex justify-center">

                <div
                    className={`rounded-full px-8 py-4 text-xl font-bold text-white ${
                        colors[emotion] || colors.Unknown
                    }`}
                >
                    {emotion}
                </div>

            </div>

        </div>

    );

}