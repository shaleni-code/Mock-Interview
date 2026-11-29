import { motion } from "framer-motion";

import {
    FaEye,
    FaMicrophone,
    FaStar
} from "react-icons/fa";

const recommendations = [

    {
        title: "Improve Eye Contact",
        description:
            "Maintain consistent eye contact while answering technical questions.",
        icon: <FaEye />,
        color:
            "from-cyan-500/20 to-blue-500/10",
        iconColor:
            "text-cyan-400"
    },

    {
        title: "Reduce Filler Words",
        description:
            "Try replacing words like 'um', 'uh' and 'like' with short pauses.",
        icon: <FaMicrophone />,
        color:
            "from-purple-500/20 to-violet-500/10",
        iconColor:
            "text-purple-400"
    },

    {
        title: "Use STAR Method",
        description:
            "Structure behavioral answers using Situation, Task, Action and Result.",
        icon: <FaStar />,
        color:
            "from-amber-500/20 to-orange-500/10",
        iconColor:
            "text-amber-400"
    }

];


export default function AIRecommendations() {

    return (

        <div className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-5
        ">

            {recommendations.map(
                (item, index) => (

                    <motion.div
                        key={index}
                        whileHover={{
                            y: -5
                        }}
                        className={`
                            bg-gradient-to-br
                            ${item.color}
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                        `}
                    >

                        <div className={`
                            ${item.iconColor}
                            text-2xl
                            mb-5
                        `}>
                            {item.icon}
                        </div>

                        <h3 className="
                            text-white
                            font-bold
                            text-lg
                        ">
                            {item.title}
                        </h3>

                        <p className="
                            text-slate-400
                            text-sm
                            leading-6
                            mt-2
                        ">
                            {item.description}
                        </p>

                    </motion.div>

                )
            )}

        </div>

    );
}