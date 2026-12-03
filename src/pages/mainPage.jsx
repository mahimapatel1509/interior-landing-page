import React from 'react'
import Testimonial from '../components/testimonial'
import ClientRequirement from '../components/clientRequirement'
import WorkInfo from '../components/workInfo'
import OneTestimonial from '../components/oneTestimonial'
import InfiniteSlider from '../components/infiniteSlider'
import ClientsFeedback from '../components/clientsFeedback'

import ConsultationHero from '../components/ConsultationHero'
import FeaturedLogos from '../components/featureLogos'
import Features from '../components/features'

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
