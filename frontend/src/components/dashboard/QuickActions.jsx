import { Link } from "react-router-dom";

import {
    FaVideo,
    FaChartBar,
    FaFilePdf
} from "react-icons/fa";

import { motion } from "framer-motion";


const actions = [

    {
        title: "Start Interview",
        description:
            "Begin a new AI mock interview",
        path:
            "/interview-setup",
        icon:
            <FaVideo />,
        color:
            "from-cyan-500 to-blue-600"
    },

    {
        title: "View Analytics",
        description:
            "Analyze your performance",
        path:
            "/analytics",
        icon:
            <FaChartBar />,
        color:
            "from-purple-500 to-violet-600"
    },

    {
        title: "View Reports",
        description:
            "Review interview reports",
        path:
            "/reports",
        icon:
            <FaFilePdf />,
        color:
            "from-emerald-500 to-green-600"
    }

];


export default function QuickActions() {

    return (

        <div className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-5
        ">

            {actions.map(
                (action, index) => (

                    <Link
                        key={index}
                        to={action.path}
                    >

                        <motion.div
                            whileHover={{
                                scale: 1.02,
                                y: -3
                            }}
                            className={`
                                bg-gradient-to-r
                                ${action.color}
                                rounded-2xl
                                p-6
                                shadow-xl
                            `}
                        >

                            <div className="
                                text-3xl
                                mb-5
                            ">
                                {action.icon}
                            </div>

                            <h3 className="
                                text-xl
                                font-bold
                            ">
                                {action.title}
                            </h3>

                            <p className="
                                text-sm
                                text-white/70
                                mt-2
                            ">
                                {action.description}
                            </p>

                        </motion.div>

                    </Link>

                )
            )}

        </div>

    );
}