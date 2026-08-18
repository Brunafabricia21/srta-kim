import { Header } from "@/components/kim/header";
import { Hero } from "@/components/kim/hero";
import { Story } from "@/components/kim/story";
import { Menu } from "@/components/kim/menu";
import { Differentiators } from "@/components/kim/differentiators";
import { Testimonials } from "@/components/kim/testimonials";
import { Footer } from "@/components/kim/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f1117] text-white">
      <Header />
      <Hero />
      <Story />
      <Menu />
      <Differentiators />
      <Testimonials />
      <Footer />
    </main>
  );
}
