export default function HeadPoseCard({

    headPose,

}) {

    return (

        <div className="rounded-3xl bg-slate-900 p-6">

            <h2 className="text-xl font-bold">

                Head Position

            </h2>

            <div className="mt-8 text-center">

                <h1 className="text-3xl font-bold text-cyan-400">

                    {headPose}

                </h1>

            </div>

        </div>

    );

}