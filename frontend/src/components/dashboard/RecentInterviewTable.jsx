import { Link } from "react-router-dom";

export default function RecentInterviewTable({
    interviews = []
}) {

    return (

        <div className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            shadow-xl
        ">

            <div className="
                flex
                items-center
                justify-between
                mb-6
            ">

                <div>

                    <h2 className="
                        text-xl
                        font-bold
                        text-white
                    ">
                        Recent Interviews
                    </h2>

                    <p className="
                        text-sm
                        text-slate-500
                        mt-1
                    ">
                        Your latest interview attempts
                    </p>

                </div>

                <Link
                    to="/results"
                    className="
                        text-sm
                        text-cyan-400
                        hover:text-cyan-300
                    "
                >
                    View All
                </Link>

            </div>


            {interviews.length === 0 ? (

                <div className="
                    py-12
                    text-center
                    text-slate-500
                ">

                    No interviews yet.

                    <div className="mt-4">

                        <Link
                            to="/interview-setup"
                            className="
                                inline-block
                                px-5
                                py-2
                                rounded-xl
                                bg-cyan-500
                                text-slate-950
                                font-semibold
                            "
                        >
                            Start Your First Interview
                        </Link>

                    </div>

                </div>

            ) : (

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="
                                text-left
                                border-b
                                border-slate-800
                                text-slate-400
                                text-sm
                            ">

                                <th className="pb-4">
                                    Role
                                </th>

                                <th className="pb-4">
                                    Score
                                </th>

                                <th className="pb-4">
                                    Date
                                </th>

                                <th className="pb-4">
                                    Status
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {interviews.map(
                                (item, index) => (

                                    <tr
                                        key={
                                            item.id ||
                                            index
                                        }
                                        className="
                                            border-b
                                            border-slate-800
                                            hover:bg-slate-800/40
                                        "
                                    >

                                        <td className="
                                            py-4
                                            text-white
                                            font-medium
                                        ">
                                            {item.role}
                                        </td>

                                        <td className="
                                            text-cyan-400
                                            font-semibold
                                        ">
                                            {item.score}%
                                        </td>

                                        <td className="
                                            text-slate-400
                                        ">
                                            {item.date}
                                        </td>

                                        <td>

                                            <span className="
                                                px-3
                                                py-1
                                                rounded-full
                                                text-xs
                                                bg-emerald-500/10
                                                text-emerald-400
                                            ">
                                                {item.status ||
                                                    "Completed"}
                                            </span>

                                        </td>

                                    </tr>

                                )
                            )}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    );
}