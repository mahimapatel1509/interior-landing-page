import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import blogCategoryData from "../../data/blogCategoryData";
import { ThemeContext } from "../../context/themeContext";


export default function BlogCategoryDetails() {
      const { themeClasses } = useContext(ThemeContext);
    const {id} = useParams()
    let categoryData = blogCategoryData.filter((item)=>item.id === Number(id))

      // If invalid ID
  if (!categoryData) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center px-6 ${themeClasses}`}
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            Blog Not Found
          </h1>

          <p className="mb-6 opacity-70">
            The blog you're looking for doesn't exist.
          </p>

          <Link
            to="/blog"
            className="inline-block rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
       <section
      className={`min-h-screen py-16 sm:py-20 lg:py-24 ${themeClasses}`}
    >
      <div className="mx-auto w-[92%] max-w-7xl">

        {/* Back Button */}
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium opacity-70 transition hover:opacity-100"
        >
          ← Back to Blog
        </Link>

        {/* Main Content */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* ================= IMAGE ================= */}
          <div className="overflow-hidden rounded-2xl">
            <img
              src={categoryData.image}
              alt={categoryData.title}
              className="
                h-87
                w-full
                object-cover
                transition-transform
                duration-700
                hover:scale-105
                sm:h-[450px]
                lg:h-[600px]
              "
            />
          </div>

          {/* ================= CONTENT ================= */}
          <div className="flex flex-col">

            {/* Category */}
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] opacity-60">
              {categoryData.category}
            </p>

            {/* Title */}
            <h1
              className="
                text-3xl
                font-bold
                leading-tight
                sm:text-4xl
                lg:text-5xl
              "
            >
              {categoryData.title}
            </h1>

            {/* Read Time */}
            <div className="mt-5 flex items-center gap-3 text-sm opacity-60">
              
              <span>{categoryData.readTime}</span>
            </div>

            {/* Divider */}
            <div className="my-7 h-px w-full bg-current opacity-10"></div>

            {/* Description */}
            <p
              className="
                text-base
                leading-8
                opacity-70
                sm:text-lg
                sm:leading-9
              "
            >
              {categoryData.description}
            </p>

            {/* Extra Content */}
            <div className="mt-8 space-y-5 text-sm leading-7 opacity-70 sm:text-base">
              <p>
                Creating a beautiful home is not always about making
                dramatic changes. Sometimes, small and thoughtful
                choices can completely transform the way a space
                looks and feels.
              </p>

              <p>
                From choosing the right furniture and colors to
                introducing natural materials and better lighting,
                every detail contributes to the overall atmosphere
                of your home.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/blog"
                className="
                  rounded-lg
                  bg-black
                  px-7
                  py-3
                  text-sm
                  font-medium
                  text-white
                  transition
                  duration-300
                  hover:bg-gray-800
                "
              >
                Explore More Blogs
              </Link>

              <Link
                to="/shop"
                className="
                  rounded-lg
                  border
                  border-current
                  px-7
                  py-3
                  text-sm
                  font-medium
                  transition
                  duration-300
                  hover:bg-black
                  hover:text-white
                "
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>

        {/* ================= ARTICLE SECTION ================= */}

        <div className="mx-auto mt-20 max-w-4xl border-t border-current/10 pt-12 lg:mt-28">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] opacity-50">
            Interior Journal
          </p>

          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
            Creating a Space That Feels Like Home
          </h2>

          <div className="space-y-6 text-base leading-8 opacity-70 sm:text-lg sm:leading-9">
            <p>
              A home should reflect the people who live in it.
              Beautiful interiors are not simply about following
              trends; they are about creating a space that feels
              comfortable, personal, and timeless.
            </p>

            <p>
              Start by understanding how you use the room. Think
              about the furniture you need, the amount of natural
              light available, and the atmosphere you want to create.
              Once these elements are clear, selecting colors,
              materials, and decorative pieces becomes much easier.
            </p>

            <p>
              The best interiors often combine functionality with
              personality. A carefully selected piece of furniture,
              a favorite artwork, a plant, or even a simple change
              in lighting can give a room an entirely different
              character.
            </p>
          </div>
        </div>

      </div>
    </section>
    </>
  )
}
