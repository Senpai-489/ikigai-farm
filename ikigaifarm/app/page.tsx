import dynamic from "next/dynamic";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Reasonforbeing from "./components/Reasonforbeing";
import ExperiencesHomeSection from "./components/ExperiencesHomeSection";
import LastHomeSection from "./components/LastHomeSection";
import Footer from "./components/Footer";
import MasonryGrid from "./components/MasonryGrid";

const ActivitiesHomeSection = dynamic(
  () => import("./components/ActivitiesHomeSection"),
  {
    loading: () => (
      <section className="min-h-[28rem] bg-[#fdfdf1]" aria-label="Loading activities" />
    ),
  },
);

const FAQSection = dynamic(() => import("./components/FAQs"), {
  loading: () => <section className="min-h-[20rem] bg-[#faf6ea]" aria-label="Loading FAQs" />,
});

const gridImages = [
  "/Ikigai_down_Photo_Dump/1.webp",
  "/Ikigai_down_Photo_Dump/2.webp",
  "/Ikigai_down_Photo_Dump/3.webp",
  "/Ikigai_down_Photo_Dump/4.webp",
  "/Ikigai_down_Photo_Dump/5.webp",
  "/Ikigai_down_Photo_Dump/6.webp",
  "/Ikigai_down_Photo_Dump/7.webp",
  "/Ikigai_down_Photo_Dump/8.webp",
  "/Ikigai_down_Photo_Dump/9.webp",
  "/Ikigai_down_Photo_Dump/10.webp",
  "/Ikigai_down_Photo_Dump/11.webp",
  "/Ikigai_down_Photo_Dump/12.webp",
  "/Ikigai_down_Photo_Dump/13.webp",
  "/Ikigai_down_Photo_Dump/14.webp",
  "/Ikigai_down_Photo_Dump/15.webp",
  "/Ikigai_down_Photo_Dump/16.webp",
  "/Ikigai_down_Photo_Dump/17.webp",
  "/Ikigai_down_Photo_Dump/18.webp",
  "/Ikigai_down_Photo_Dump/19.webp",
  "/Ikigai_down_Photo_Dump/20.webp",
  "/Ikigai_down_Photo_Dump/21.webp",
  "/Ikigai_down_Photo_Dump/22.webp",
  
  "/Ikigai_down_Photo_Dump/24.webp",
  "/Ikigai_down_Photo_Dump/25.webp",
  "/Ikigai_down_Photo_Dump/26.webp",
  "/Ikigai_down_Photo_Dump/27.webp",
  "/Ikigai_down_Photo_Dump/28.webp",
  "/Ikigai_down_Photo_Dump/29.webp",
  "/Ikigai_down_Photo_Dump/30.webp",
  "/Ikigai_down_Photo_Dump/31.webp",
  "/Ikigai_down_Photo_Dump/32.webp",

  

]

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <Reasonforbeing />
      <ExperiencesHomeSection />
      <ActivitiesHomeSection />
      <LastHomeSection />
      <MasonryGrid images={gridImages} />
      <FAQSection />
      <Footer />
    </main>
  );
}
