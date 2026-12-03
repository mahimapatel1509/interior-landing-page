import React from 'react'
import BlogHeroCarousel from '../components/blog/BlogHeroCarousel'
import FeaturedArticle from '../components/blog/FeaturedArticle'
import BlogCategory from '../components/blog/BlogCategory'
import BlogCardContent from '../components/blog/BlogCardContent'
import Newsletter from '../components/blog/NewsLetter'

export default function BlogPage() {
  return (
    <>
      <BlogHeroCarousel/>
      <FeaturedArticle/>
      <BlogCategory/>
      <BlogCardContent/>
      <Newsletter/>
    </>
  )
}
