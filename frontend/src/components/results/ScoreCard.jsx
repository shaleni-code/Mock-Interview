import { motion } from "framer-motion";

export default function ScoreCard({

title,

score,

color

}){

return(

<motion.div

whileHover={{y:-5}}

className="rounded-2xl bg-slate-900 p-6 border border-slate-800"

>

<p className="text-slate-400">

{title}

</p>

<h2

className={`mt-4 text-5xl font-black ${color}`}

>

{score}%

</h2>

</motion.div>

);

}

export default function ProgressBar({

label,

value,

color

}){

return(

<div>

<div className="mb-2 flex justify-between">

<span>{label}</span>

<span>{value}%</span>

</div>

<div className="h-3 rounded-full bg-slate-800">

<div

className={`h-3 rounded-full ${color}`}

style={{

width:`${value}%`

}}

>

</div>

</div>

</div>

);

}export default function RecommendationCard({

recommendation

}){

const color={

"Strong Hire":"bg-green-500",

"Hire":"bg-cyan-500",

"Consider":"bg-yellow-500",

"Needs Improvement":"bg-orange-500",

"Not Recommended":"bg-red-500"

}[recommendation];

return(

<div

className={`rounded-3xl p-8 text-center ${color}`}

>

<h1 className="text-4xl font-black">

{recommendation}

</h1>

</div>

);

}
export default function StrengthCard({

strengths

}){

return(

<div className="rounded-3xl bg-green-900/20 p-8">

<h2 className="text-2xl font-bold">

Strengths

</h2>

<ul className="mt-6 space-y-3">

{

strengths.map((s,i)=>(

<li key={i}>

✅ {s}

</li>

))

}

</ul>

</div>

);

}

export default function WeaknessCard({

weaknesses

}){

return(

<div className="rounded-3xl bg-red-900/20 p-8">

<h2 className="text-2xl font-bold">

Weaknesses

</h2>

<ul className="mt-6 space-y-3">

{

weaknesses.map((s,i)=>(

<li key={i}>

❌ {s}

</li>

))

}

</ul>

</div>

);

}
export default function ImprovementPlan({

plan

}){

return(

<div className="rounded-3xl bg-cyan-900/20 p-8">

<h2 className="text-2xl font-bold">

Improvement Plan

</h2>

<ol className="mt-6 space-y-3 list-decimal pl-5">

{

plan.map((s,i)=>(

<li key={i}>

{s}

</li>

))

}

</ol>

</div>

);

}export default function ReportActions({

download,

email

}){

return(

<div className="flex gap-5">

<button

onClick={download}

className="rounded-xl bg-cyan-500 px-6 py-3"

>

Download PDF

</button>

<button

onClick={email}

className="rounded-xl bg-indigo-500 px-6 py-3"

>

Email Report

</button>

</div>

);

}