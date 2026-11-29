import {

Radar,

RadarChart,

PolarGrid,

PolarAngleAxis,

ResponsiveContainer,

} from "recharts";

export default function RadarChartCard({

data,

}){

const chartData=[

{

subject:"Communication",

score:data.communication,

},

{

subject:"Confidence",

score:data.confidence,

},

{

subject:"Technical",

score:data.technical,

},

{

subject:"Grammar",

score:data.grammar,

},

{

subject:"Fluency",

score:data.fluency,

},

];

return(

<div className="rounded-3xl bg-slate-900 p-8">

<h2 className="text-2xl font-bold">

Skill Radar

</h2>

<div className="mt-8 h-96">

<ResponsiveContainer>

<RadarChart data={chartData}>

<PolarGrid/>

<PolarAngleAxis dataKey="subject"/>

<Radar

dataKey="score"

fill="#06b6d4"

stroke="#06b6d4"

fillOpacity={0.6}

/>

</RadarChart>

</ResponsiveContainer>

</div>

</div>

);

}