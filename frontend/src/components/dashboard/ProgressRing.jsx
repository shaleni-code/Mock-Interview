import {
    CircularProgressbar,
    buildStyles
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

export default function ProgressRing({
    value = 0,
    title = "Score"
}) {

    return (

        <div className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            shadow-xl
            flex
            flex-col
            items-center
            justify-center
            min-h-[180px]
        ">

            <h3 className="
                text-white
                font-semibold
                mb-5
            ">
                {title}
            </h3>

            <div className="
                w-32
                h-32
            ">

                <CircularProgressbar
                    value={value}
                    text={`${value}%`}
                    styles={buildStyles({

                        pathColor: "#22d3ee",

                        trailColor: "#1e293b",

                        textColor: "#ffffff",

                        textSize: "20px",

                        pathTransitionDuration: 0.8

                    })}
                />

            </div>

        </div>

    );
}