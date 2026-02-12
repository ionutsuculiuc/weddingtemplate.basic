import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StorySection from "./components/StorySection";
import EventsSection from "./components/EventsSection";
import CountdownSection from "./components/CountdownSection";
import LocationSection from "./components/LocationSection";
import RSVPSection from "./components/RSVPSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <StorySection />
      <EventsSection />
      <CountdownSection />
      <LocationSection />
      <RSVPSection />
      <Footer />
    </>
  );
}
