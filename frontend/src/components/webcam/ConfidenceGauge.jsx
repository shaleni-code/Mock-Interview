export default function ConfidenceGauge({

confidence,

}) {

return (

<div className="rounded-3xl bg-slate-900 p-6">

<h2 className="text-xl font-bold">

AI Confidence

</h2>

<div className="mt-6">

<div className="h-4 rounded-full bg-slate-700">

<div

className="h-4 rounded-full bg-cyan-500 transition-all"

style={{

width:`${confidence}%`

}}

/>

</div>

<h1 className="mt-6 text-5xl font-black text-cyan-400">

{confidence}%

</h1>

</div>

</div>

);

}