import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Features from "../../components/Features/Features";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import InterviewCategories from "../../components/InterviewCategories/InterviewCategories";
import Statistics from "../../components/Statistics/Statistics";
import Testimonials from "../../components/Testimonials/Testimonials";
import FAQ from "../../components/FAQ/FAQ";
import CTA from "../../components/CTA/CTA";
import Footer from "../../components/Footer/Footer";

export default function Home() {

    return (
        <main className="min-h-screen bg-slate-950 text-white overflow-x-hidden">

            <Navbar />

            <section id="home">
                <Hero />
            </section>

            <section id="features">
                <Features />
            </section>

            <section id="how-it-works">
                <HowItWorks />
            </section>

            <section id="categories">
                <InterviewCategories />
            </section>

            <section id="statistics">
                <Statistics />
            </section>

            <section id="testimonials">
                <Testimonials />
            </section>

            <section id="faq">
                <FAQ />
            </section>

            <section id="cta">
                <CTA />
            </section>

            <section id="contact">
                <Footer />
            </section>

        </main>
    );
}