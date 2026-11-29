import { motion } from "framer-motion";

export default function VoiceAnalytics({
    data,
}) {

return(

<motion.div
initial={{opacity:0}}
animate={{opacity:1}}
className="rounded-3xl border border-slate-800 bg-slate-900 p-8"
>

<h2 className="text-2xl font-bold">

Voice Analytics

</h2>

<div className="mt-8 grid grid-cols-2 gap-5">

<Card
title="Emotion"
value={data.emotion}
/>

<Card
title="Confidence"
value={`${data.confidence}%`}
/>

<Card
title="Pitch"
value={data.pitch}
/>

<Card
title="Volume"
value={data.volume}
/>

<Card
title="Duration"
value={`${data.duration}s`}
/>

<Card
title="Speaking Rate"
value={data.speakingRate}
/>

</div>

</motion.div>

);

}

function Card({title,value}){

return(

<div className="rounded-xl bg-slate-800 p-5">

<p className="text-slate-400">

{title}

</p>

<h3 className="mt-3 text-2xl font-bold text-cyan-400">

{value}

</h3>

</div>

);

}