import AnnouncementBar from "../components/AnnouncementBar";
import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import LogoCloud from "../components/LogoCloud";
import Feature from "../components/Feature";
import Features2 from "../components/Features2";
import Component1 from "../components/Component1";
import Testimonial from "../components/Testimonial";
import CalltoAction from "../components/CalltoAction";
import Footer from "../components/Footer";






export default function LandingPage() {
  return (
    <div>
      <AnnouncementBar />
      <NavBar />
      <Hero />
      <LogoCloud />
      <Feature />
      <Features2/>
      <Component1 />
      <Testimonial />
      <CalltoAction />
      <Footer />


      {/* Add hero, navbar, etc later */}
    </div>
  );
}
