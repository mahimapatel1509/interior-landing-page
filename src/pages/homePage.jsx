import React from "react";
import VideoSec from "../components/videoSec";
import ClientRequirement from "../components/clientRequirement";
import ClientsFeedback from "../components/clientsFeedback";
import ConsultationHero from "../components/ConsultationHero";
import FeaturedLogos from "../components/featureLogos";
import Features from "../components/features";
import InfiniteSlider from "../components/infiniteSlider";
import OneTestimonial from "../components/oneTestimonial";
import Testimonial from "../components/testimonial";
import WorkInfo from "../components/workInfo";
import Header from "../components/header"

export default function HomePage() {
  return (
    <>
    <Header/>
      <VideoSec />
      <WorkInfo />
      <Testimonial />
      <ClientRequirement />
      <OneTestimonial />
      <InfiniteSlider />
      <ClientsFeedback />
      <Features />
      <ConsultationHero />
      <FeaturedLogos />
      
    </>
  );
}
