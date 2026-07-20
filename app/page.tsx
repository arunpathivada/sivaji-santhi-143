import Preloader from "@/components/Preloader";
import PetalField from "@/components/decor/PetalField";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Invitation from "@/components/Invitation";
import Events from "@/components/Events";
import Venue from "@/components/Venue";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import MusicToggle from "@/components/MusicToggle";

export default function Home() {
  return (
    <>
      <Preloader />
      <PetalField />
      <MusicToggle />

      <main className="relative z-10 mx-auto max-w-2xl">
        <Hero />
        <Countdown />
        <Invitation />
        <Events />
        <Venue />
        <Gallery />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
