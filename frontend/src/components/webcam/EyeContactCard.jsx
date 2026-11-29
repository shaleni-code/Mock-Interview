export default function EyeContactCard({

eyeContact,

}){

return(

<div className="rounded-3xl bg-slate-900 p-6">

<h2 className="text-xl font-bold">

Eye Contact

</h2>

<div className="mt-8">

{

eyeContact ?

<div className="text-green-400 text-3xl">

✅ Looking at Camera

</div>

:

<div className="text-red-400 text-3xl">

❌ Look Towards Camera

</div>

}

</div>

</div>

);

}