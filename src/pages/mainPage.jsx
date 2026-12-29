import React from 'react'
import Testimonial from '../components/testimonial'
import ClientRequirement from '../components/ClientRequirement'
import WorkInfo from '../components/workInfo'
import OneTestimonial from '../components/oneTestimonial'
import InfiniteSlider from '../components/InfiniteSlider'
import ClientsFeedback from '../components/ClientsFeedback'

import ConsultationHero from '../components/ConsultationHero'
import FeaturedLogos from '../components/FeatureLogos'
import Features from '../components/Features'

export default function MainPage() {
  return (
    <>
<WorkInfo/>
<Testimonial/>
<ClientRequirement/>
<OneTestimonial/>
<InfiniteSlider/>
<ClientsFeedback/>
<Features/>
<ConsultationHero/>
<FeaturedLogos/>
    </>
  )
}
