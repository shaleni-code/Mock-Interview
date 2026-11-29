export default function RecommendationCard({

score

}){

let title;

let color;

let description;

if(score>=90){

title="Strong Hire";

color="bg-green-600";

description="Excellent technical and communication skills.";

}

else if(score>=75){

title="Hire";

color="bg-cyan-600";

description="Very good interview performance.";

}

else if(score>=60){

title="Borderline";

color="bg-yellow-500";

description="Needs improvement before hiring.";

}

else{

title="Reject";

color="bg-red-600";

description="Candidate requires significant improvement.";

}

return(

<div className={`${color} rounded-3xl p-8`}>

<h2 className="text-4xl font-bold">

{title}

</h2>

<p className="mt-5">

{description}

</p>

<h1 className="mt-8 text-6xl font-black">

{score}%

</h1>

</div>

);

}