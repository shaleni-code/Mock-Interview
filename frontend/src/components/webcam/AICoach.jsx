export default function AICoach({

    confidence,
    eyeContact,
    emotion,

}) {

    let advice = [];

    if (!eyeContact)
        advice.push("👀 Look directly into the camera.");

    if (confidence < 70)
        advice.push("🗣 Speak more confidently.");

    if (emotion === "Sad")
        advice.push("🙂 Smile slightly while answering.");

    if (emotion === "Neutral")
        advice.push("💬 Add more enthusiasm to your answer.");

    if (advice.length === 0)
        advice.push("✅ Excellent! Keep going.");

    return (

        <div className="rounded-3xl bg-cyan-900/20 border border-cyan-700 p-6">

            <h2 className="text-xl font-bold">

                AI Coach

            </h2>

            <div className="mt-6 space-y-3">

                {advice.map((item, index) => (

                    <div
                        key={index}
                        className="rounded-xl bg-slate-900 p-4"
                    >
                        {item}
                    </div>

                ))}

            </div>

        </div>

    );

}