import { useEffect, useState } from "react";

import { getReport } from "../../api/report";

import { useLocation } from "react-router-dom";

export default function InterviewReport(){

    const { state } = useLocation();

    const interviewId = state.interviewId;

    const [report,setReport]=useState(null);

    useEffect(()=>{

        load();

    },[]);

    async function load(){

        const res = await getReport(interviewId);

        setReport(res.data);

    }

    if(!report)

        return <div>Loading...</div>;

    return(

<div className="min-h-screen bg-slate-950 text-white p-10">

<h1 className="text-4xl font-bold">

Interview Evaluation

</h1>

<div className="grid md:grid-cols-3 gap-8 mt-10">

<Card
title="Overall"
score={report.overall}
/>

<Card
title="Technical"
score={report.technical}
/>

<Card
title="Communication"
score={report.communication}
/>

<Card
title="Grammar"
score={report.grammar}
/>

<Card
title="Confidence"
score={report.confidence}
/>

<Card
title="Eye Contact"
score={report.eye_contact}
/>

</div>

</div>

    );

}

function Card({

title,

score

}){

return(

<div className="rounded-3xl bg-slate-900 p-8">

<h2 className="text-xl">

{title}

</h2>

<h1 className="mt-5 text-5xl font-black text-cyan-400">

{score}

%

</h1>

</div>

);

}