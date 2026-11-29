export default function ScoreProgress({

label,

score,

color="bg-cyan-500"

}){

return(

<div>

<div className="flex justify-between mb-2">

<span>{label}</span>

<span>{score}%</span>

</div>

<div className="h-3 rounded-full bg-slate-800">

<div

className={`h-3 rounded-full ${color}`}

style={{

width:`${score}%`

}}

>

</div>

</div>

</div>

);

}