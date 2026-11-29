import { useMemo } from "react";

export default function useSpeechAnalytics(text) {

    return useMemo(() => {

        const words = text
            .trim()
            .split(/\s+/)
            .filter(Boolean);

        const fillers = [

            "um",
            "uh",
            "actually",
            "basically",
            "like",

        ];

        let fillerCount = 0;

        words.forEach(word => {

            if (

                fillers.includes(

                    word.toLowerCase()

                )

            ) {

                fillerCount++;

            }

        });

        return {

            words: words.length,

            fillerWords: fillerCount,

            speechRate: words.length * 2,

        };

    }, [text]);

}