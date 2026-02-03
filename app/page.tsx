import Hero from "@/components/Hero";
import Classes from "@/components/Classes";
import Philosophy from "@/components/Philosophy";
import Footer from "@/components/Footer"; // <--- Импорт

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-stone-50">
      <Hero />
      <Classes />
      <Philosophy />
      
      {/* Новый футер */}
      <Footer />
    </main>
  );
}