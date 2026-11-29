export default function BlinkCard({

    blinkCount,

}) {

    return (

        <div className="rounded-3xl bg-slate-900 p-6">

            <h2 className="text-xl font-bold">

                Blink Count

            </h2>

            <div className="mt-8 text-center">

                <h1 className="text-5xl font-black text-cyan-400">

                    {blinkCount}

                </h1>

            </div>

        </div>

    );

}