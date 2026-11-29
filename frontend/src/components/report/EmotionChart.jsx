import {

PieChart,
Pie,
Tooltip,
Cell,
ResponsiveContainer

} from "recharts";

const COLORS=[

"#06b6d4",
"#22c55e",
"#eab308",
"#ef4444"

];

export default function EmotionChart({

data

}){

return(

<div className="rounded-3xl bg-slate-900 p-8">

<h2 className="text-2xl font-bold">

Emotion Analysis

</h2>

<div style={{height:320}}>

<ResponsiveContainer>

<PieChart>

<Pie

data={data}

dataKey="value"

nameKey="emotion"

outerRadius={120}

label

>

{

data.map((item,index)=>(

<Cell

key={index}

fill={COLORS[index%COLORS.length]}

/>

))

}

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</div>

</div>

);

}