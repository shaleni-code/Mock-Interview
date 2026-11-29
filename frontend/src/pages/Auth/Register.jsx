import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  UserIcon,
  EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";

import { registerUser } from "../../services/authService";


export default function Register() {

  const navigate = useNavigate();


  const [showPassword, setShowPassword] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);


  const [loading, setLoading] = useState(false);



  const [formData, setFormData] = useState({

    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,

  });



  // ==========================
  // HANDLE INPUT CHANGE
  // ==========================

  const handleChange = (e)=>{

    const {
      name,
      value,
      checked,
      type

    } = e.target;


    setFormData((prev)=>({

      ...prev,

      [name]:
      type === "checkbox"
      ?
      checked
      :
      value

    }));

  };




  // ==========================
  // REGISTER SUBMIT
  // ==========================

  const handleSubmit = async(e)=>{

    e.preventDefault();



    if(!formData.fullName.trim()){

      toast.error("Full Name required");
      return;

    }



    if(!formData.email.trim()){

      toast.error("Email required");
      return;

    }



    if(formData.password.length < 6){

      toast.error(
        "Password must be 6 characters"
      );

      return;

    }



    if(
      formData.password !==
      formData.confirmPassword
    ){

      toast.error(
        "Passwords do not match"
      );

      return;

    }



    if(!formData.agree){

      toast.error(
        "Accept Terms & Conditions"
      );

      return;

    }



    try{


      setLoading(true);



      const response = await registerUser({

        fullname:
        formData.fullName,

        email:
        formData.email,

        password:
        formData.password

      });



      toast.success(
        response.data.message
      );


      navigate("/login");


    }
    catch(error){


      console.log(error);


      toast.error(

        error.response?.data?.message
        ||
        "Registration Failed"

      );


    }
    finally{

      setLoading(false);

    }


  };



  return (

<div className="relative flex min-h-screen items-center justify-center bg-slate-950 px-6">


<motion.div

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

className="w-full max-w-lg rounded-3xl bg-slate-900 p-8"

>


<h1 className="text-center text-4xl font-bold text-white">

Create Account

</h1>



<form
onSubmit={handleSubmit}
className="mt-8 space-y-5"
>


{/* FULL NAME */}

<div className="relative">

<UserIcon className="absolute left-4 top-3 h-5 text-slate-400"/>


<input

type="text"

name="fullName"

value={formData.fullName}

onChange={handleChange}

placeholder="Full Name"

className="w-full rounded-xl bg-slate-800 py-3 pl-12 text-white"

/>

</div>




{/* EMAIL */}

<div className="relative">

<EnvelopeIcon className="absolute left-4 top-3 h-5 text-slate-400"/>


<input

type="email"

name="email"

value={formData.email}

onChange={handleChange}

placeholder="Email"

className="w-full rounded-xl bg-slate-800 py-3 pl-12 text-white"

/>

</div>




{/* PASSWORD */}

<div className="relative">

<LockClosedIcon className="absolute left-4 top-3 h-5 text-slate-400"/>


<input

type={
showPassword
?
"text"
:
"password"
}

name="password"

value={formData.password}

onChange={handleChange}

placeholder="Password"

className="w-full rounded-xl bg-slate-800 py-3 pl-12 pr-12 text-white"

/>


<button

type="button"

onClick={()=>setShowPassword(!showPassword)}

className="absolute right-4 top-3 text-white"

>

{
showPassword
?
<EyeSlashIcon className="h-5"/>
:
<EyeIcon className="h-5"/>
}

</button>


</div>




{/* CONFIRM PASSWORD */}


<div className="relative">


<LockClosedIcon className="absolute left-4 top-3 h-5 text-slate-400"/>


<input

type={
showConfirm
?
"text"
:
"password"
}

name="confirmPassword"

value={formData.confirmPassword}

onChange={handleChange}

placeholder="Confirm Password"

className="w-full rounded-xl bg-slate-800 py-3 pl-12 pr-12 text-white"

/>


<button

type="button"

onClick={()=>setShowConfirm(!showConfirm)}

className="absolute right-4 top-3 text-white"

>

{
showConfirm
?
<EyeSlashIcon className="h-5"/>
:
<EyeIcon className="h-5"/>
}

</button>


</div>





<label className="flex gap-2 text-slate-400">


<input

type="checkbox"

name="agree"

checked={formData.agree}

onChange={handleChange}

/>


Accept Terms & Conditions


</label>





<button

disabled={loading}

className="w-full rounded-xl bg-cyan-600 py-3 font-bold text-white"

>


{
loading
?
"Creating Account..."
:
"Create Account"
}


</button>



</form>



<p className="mt-6 text-center text-slate-400">

Already have account?


<Link
to="/login"
className="ml-2 text-cyan-400"
>

Login

</Link>


</p>



</motion.div>


</div>

  );

}