import{

BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer

} from "recharts";

export default function SpeechChart({

data

}){

return(

<div className="rounded-3xl bg-slate-900 p-8">

<h2 className="text-2xl font-bold">

Speech Analytics

</h2>

<div style={{height:320}}>

<ResponsiveContainer>

<BarChart data={data}>

<XAxis dataKey="label"/>

<YAxis/>

<Tooltip/>

<Bar

dataKey="value"

fill="#06b6d4"

/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

);

}