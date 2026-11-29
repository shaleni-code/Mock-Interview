import {
    CheckCircleIcon,
} from "@heroicons/react/24/solid";

export default function StrengthCard({
    strengths = [],
}) {

    // --------------------------------------------------
    // Make sure strengths is always an array
    // --------------------------------------------------

    const safeStrengths =
        Array.isArray(strengths)
            ? strengths
            : strengths
                ? [strengths]
                : [];


    return (

        <div
            className="
                rounded-3xl
                border
                border-slate-800
                bg-gradient-to-br
                from-slate-900
                via-slate-900
                to-slate-950
                p-6
                shadow-xl
            "
        >

            {/* HEADER */}

            <div
                className="
                    mb-6
                    flex
                    items-center
                    gap-3
                "
            >

                <div
                    className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        bg-green-500/10
                    "
                >

                    <CheckCircleIcon
                        className="
                            h-6
                            w-6
                            text-green-400
                        "
                    />

                </div>


                <div>

                    <h2
                        className="
                            text-xl
                            font-bold
                            text-white
                        "
                    >
                        Strengths
                    </h2>

                    <p
                        className="
                            text-sm
                            text-slate-400
                        "
                    >
                        Your strongest areas
                    </p>

                </div>

            </div>


            {/* STRENGTHS */}

            {safeStrengths.length > 0 ? (

                <div className="space-y-3">

                    {safeStrengths.map(
                        (strength, index) => {

                            // --------------------------------
                            // Handle strings
                            // --------------------------------

                            if (
                                typeof strength ===
                                "string"
                            ) {

                                return (

                                    <div
                                        key={index}
                                        className="
                                            flex
                                            items-start
                                            gap-3
                                            rounded-xl
                                            bg-slate-800/60
                                            p-4
                                        "
                                    >

                                        <CheckCircleIcon
                                            className="
                                                mt-0.5
                                                h-5
                                                w-5
                                                shrink-0
                                                text-green-400
                                            "
                                        />

                                        <p
                                            className="
                                                text-slate-200
                                            "
                                        >
                                            {strength}
                                        </p>

                                    </div>

                                );

                            }


                            // --------------------------------
                            // Handle object strengths
                            // --------------------------------

                            if (
                                typeof strength ===
                                "object"
                            ) {

                                return (

                                    <div
                                        key={index}
                                        className="
                                            rounded-xl
                                            bg-slate-800/60
                                            p-4
                                        "
                                    >

                                        <div
                                            className="
                                                flex
                                                items-start
                                                gap-3
                                            "
                                        >

                                            <CheckCircleIcon
                                                className="
                                                    mt-0.5
                                                    h-5
                                                    w-5
                                                    shrink-0
                                                    text-green-400
                                                "
                                            />


                                            <div>

                                                <p
                                                    className="
                                                        font-semibold
                                                        text-white
                                                    "
                                                >
                                                    {
                                                        strength.title ||
                                                        strength.name ||
                                                        strength.skill ||
                                                        "Strength"
                                                    }
                                                </p>


                                                {(
                                                    strength.description ||
                                                    strength.details ||
                                                    strength.reason
                                                ) && (

                                                    <p
                                                        className="
                                                            mt-1
                                                            text-sm
                                                            text-slate-400
                                                        "
                                                    >
                                                        {
                                                            strength.description ||
                                                            strength.details ||
                                                            strength.reason
                                                        }
                                                    </p>

                                                )}

                                            </div>

                                        </div>

                                    </div>

                                );

                            }


                            return null;

                        }
                    )}

                </div>

            ) : (

                /* ------------------------------------------
                   EMPTY STATE
                ------------------------------------------ */

                <div
                    className="
                        rounded-xl
                        border
                        border-dashed
                        border-slate-700
                        bg-slate-800/30
                        p-6
                        text-center
                    "
                >

                    <p
                        className="
                            text-slate-400
                        "
                    >
                        No strengths were provided
                        for this interview.
                    </p>

                </div>

            )}

        </div>

    );

}