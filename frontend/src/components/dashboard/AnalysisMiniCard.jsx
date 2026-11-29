import { motion } from "framer-motion";

export default function AnalysisMiniCard({
    title,
    value,
    icon,
    description = "AI analysis"
}) {

    return (

        <motion.div
            whileHover={{
                y: -4
            }}
            className="
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                p-5
                shadow-xl
            "
        >

            <div className="
                flex
                items-center
                justify-between
            ">

                <div className="
                    h-12
                    w-12
                    rounded-xl
                    bg-cyan-500/10
                    text-cyan-400
                    flex
                    items-center
                    justify-center
                    text-xl
                ">
                    {icon}
                </div>

                <span className="
                    text-2xl
                    font-bold
                    text-white
                ">
                    {value}
                </span>

            </div>

            <h3 className="
                mt-5
                font-semibold
                text-white
            ">
                {title}
            </h3>

            <p className="
                text-xs
                text-slate-500
                mt-1
            ">
                {description}
            </p>

            <div className="
                mt-4
                h-2
                rounded-full
                bg-slate-800
                overflow-hidden
            ">

                <div
                    className="
                        h-full
                        bg-gradient-to-r
                        from-cyan-500
                        to-blue-500
                        rounded-full
                    "
                    style={{
                        width: `${value}%`
                    }}
                />

            </div>

        </motion.div>

    );
}