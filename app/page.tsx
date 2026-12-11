import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LandingPage from "@/components/landing/LandingPage";
import SmoothScroll from "@/components/landing/SmoothScroll";

export default function Home() {
  return (
    <>
      <Navbar />
      <SmoothScroll>
        <LandingPage />
        <Footer />
      </SmoothScroll>
    </>
  );
}
