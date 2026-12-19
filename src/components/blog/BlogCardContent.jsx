import React, { useContext, useState } from "react";
import blogCardData from "../../data/blogCardData";
import { ThemeContext } from "../../context/themeContext";
import { Link } from "react-router-dom";

export default function BlogCardContent() {
  const [activeArticle, setActiveArticle] = useState(blogCardData[0]);
     const { themeClasses } = useContext(ThemeContext);

  const otherArticles = blogCardData.slice(1);

  return (
    <section className={` ${themeClasses}  px-4 py-20 sm:px-6 lg:px-10`}>
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] ">
            Journal
          </p>

          <h1 className="max-w-2xl text-4xl font-semibold leading-tight  sm:text-5xl lg:text-6xl">
            Ideas for a More Beautiful Way of Living
          </h1>
        </div>

        {/* Main Featured Article */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

          {/* Image */}
          <div className="h-[400px] overflow-hidden sm:h-[500px] lg:h-[600px]">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="lg:px-10">

            <p className="mb-4 text-sm uppercase tracking-widest ">
              {activeArticle.category}
            </p>

            <h2 className="text-3xl font-semibold leading-tight  sm:text-4xl lg:text-5xl">
              {activeArticle.title}
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 ">
              {activeArticle.description}
            </p>

            <p className="mt-5 mb-4 text-sm ">
              {activeArticle.readTime}
            </p>

            <a  href="#blog-articles"  className="mt-8 border border-black px-6 py-3 text-sm uppercase tracking-widest transition duration-300 hover:bg-black hover:text-white">
              Read Article
            </a>
          </div>
        </div>

        {/* Article Navigation */}
        <div className="mt-20 border-t border-gray-200 pt-8">


          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherArticles.map((article) => (
              <Link
              to={`/blog/card/${article.id}`}
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group text-left"
              >

                {/* Small Image */}
                <div className="mb-4 h-40 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Category */}
                <p className="mb-2 text-xs uppercase tracking-widest ">
                  {article.category}
                </p>

                {/* Title */}
                <h3 className="text-lg font-medium leading-snug  transition group-hover:text-gray-500">
                  {article.title}
                </h3>
              </Link>
            ))}
          </div>
        
        </div>
      

        </div>
     
    </section>
  );
}