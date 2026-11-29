import { motion } from "framer-motion";

export default function DashboardCard({
    title,
    value,
    icon,
    color = "from-cyan-500 to-blue-500"
}) {

    return (
        <motion.div
            whileHover={{
                scale: 1.03,
                y: -3
            }}
            transition={{
                duration: 0.2
            }}
            className={`
                bg-gradient-to-r
                ${color}
                rounded-2xl
                p-6
                shadow-xl
                text-white
                relative
                overflow-hidden
            `}
        >

            <div className="
                absolute
                -right-8
                -top-8
                h-28
                w-28
                rounded-full
                bg-white/10
            " />

            <div className="
                flex
                items-center
                justify-between
                relative
                z-10
            ">

                <div>

                    <p className="
                        text-sm
                        text-white/80
                    ">
                        {title}
                    </p>

                    <h2 className="
                        text-4xl
                        font-bold
                        mt-3
                    ">
                        {value}
                    </h2>

                </div>

                <div className="
                    text-4xl
                    opacity-90
                ">
                    {icon}
                </div>

            </div>

        </motion.div>
    );
}