import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Countries } from "@/components/countries";
import { Partners } from "@/components/partners";
import { Team } from "@/components/team";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#060B19]">
      <Navbar />
      <Hero />
      <Partners />
      <About />
      <Services />
      <Countries />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}
