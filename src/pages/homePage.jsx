import React from "react";
import VideoSec from "../components/VideoSec";
import ClientRequirement from "../components/ClientRequirement";
import ClientsFeedback from "../components/ClientsFeedback";
import ConsultationHero from "../components/ConsultationHero";
import FeaturedLogos from "../components/FeatureLogos";
import Features from "../components/Features";
import InfiniteSlider from "../components/InfiniteSlider";
import OneTestimonial from "../components/OneTestimonial";
import Testimonial from "../components/Testimonial";
import WorkInfo from "../components/WorkInfo";
import Header from "../components/Header"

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
