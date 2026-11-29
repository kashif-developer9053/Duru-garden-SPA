import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import Rituals from "@/components/home/Rituals";
import Journey from "@/components/home/Journey";
import Sanctuary from "@/components/home/Sanctuary";
import GalleryPreview from "@/components/home/GalleryPreview";
import Voices from "@/components/home/Voices";
import Marquee from "@/components/home/Marquee";
import Cinematic from "@/components/home/Cinematic";
import SocialStrip from "@/components/home/SocialStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Manifesto />
      <Rituals />
      <Journey />
      <Sanctuary />
      <Cinematic />
      <GalleryPreview />
      <Voices />
      <SocialStrip />
    </>
  );
}
