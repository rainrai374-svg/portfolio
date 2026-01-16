import About from "../components/About";
import Contact from "../components/Contact";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Contact />
    </main>
  );
}
