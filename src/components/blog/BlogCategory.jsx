import React, { useContext, useState } from "react";
import BlogCategorySelect from "./BlogCategorySelect";
import blogCategoryData from "../../data/blogCategoryData";
import { ThemeContext } from "../../context/themeContext";
import { Link } from "react-router-dom";

export default function BlogCategory() {
     const {  themeClasses } = useContext(ThemeContext);
  const [filteredBlogs, setFilteredBlogs] = useState(blogCategoryData.filter((item)=>item.category === "Seasonal"));

  const setCategory = (category) => {
    console.log("Selected Category:", category);

    if (category === "All") {
      setFilteredBlogs(blogCategoryData);
      return;
    }

    const filteredData = blogCategoryData.filter(
      (item) => item.category === category
    );

    console.log("Filtered Data:", filteredData);

    setFilteredBlogs(filteredData);
  };

  return (
    <section className={`min-h-screen w-full px-4 py-16 sm:px-6 lg:px-8 ${themeClasses}`} id="blog-articles">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm pt-5 uppercase tracking-widest text-gray-500">
            Explore Our Stories
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Categories
          </h1>
        </div>

        {/* Category Selector */}
        <BlogCategorySelect setCategory={setCategory} />

        {/* Filtered Blogs */}
     
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredBlogs.map((item) => (

              <article
                key={item.id}
                className="overflow-hidden rounded-lg  shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                    {item.category}
                  </p>

                  <h2 className={`mb-3 text-xl font-semibold `}>
                    {item.title}
                  </h2>

                  <p className="line-clamp-3 text-sm text-gray-600">
                    {item.description}
                  </p>

                  <Link to={`/blog/category/${item.id}`}  className="mt-4 text-sm font-medium underline">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
     
      
      </div>
    </section>
  );
}












