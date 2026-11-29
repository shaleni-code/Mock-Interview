export default function Footer() {

    return (

        <footer className="
            border-t
            border-slate-800
            bg-slate-900
            px-8
            py-5
            text-center
        ">

            <p className="
                text-sm
                text-slate-500
            ">
                © {new Date().getFullYear()}
                {" "}
                AI Mock Interview.
                All rights reserved.
            </p>

        </footer>

    );
}