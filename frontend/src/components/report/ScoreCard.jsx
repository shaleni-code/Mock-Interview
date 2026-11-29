import { motion } from "framer-motion";

export default function ScoreCard({score}){

return(

<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

className="rounded-3xl bg-gradient-to-r from-cyan-600 to-blue-700 p-10"

>

<h2 className="text-3xl font-bold">

Overall AI Score

</h2>

<div className="mt-8 text-center">

<h1 className="text-8xl font-black">

{score}%

</h1>

</div>

</motion.div>

);

}