import {

LineChart,
Line,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer

} from "recharts";

export default function ConfidenceChart({data}){

return(

<div className="rounded-3xl bg-slate-900 p-8">

<h2 className="text-2xl font-bold mb-8">

Confidence Timeline

</h2>

<div style={{width:"100%",height:320}}>

<ResponsiveContainer>

<LineChart data={data}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="time"/>

<YAxis/>

<Tooltip/>

<Line

type="monotone"

dataKey="confidence"

stroke="#06b6d4"

strokeWidth={3}

/>

</LineChart>

</ResponsiveContainer>

</div>

</div>

);

}