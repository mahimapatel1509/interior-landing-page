import categoryData from "../data/category";

export default function ProductCategory({ setCategory }) {
  return (
    <section className="mx-auto w-[92%] max-w-7xl py-10" >
      <h1 className="mb-8 text-center text-3xl font-medium sm:text-4xl">
        Shop by Category
      </h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categoryData.map((item) => {
          return (
            <div
              key={item.id}
              onClick={() => setCategory(item.name)}
              className="group cursor-pointer overflow-hidden"
            >
              <div className="h-44 overflow-hidden sm:h-52 lg:h-60">
                <img
                  className="h-full w-full object-cover transition duration-500 ease-in-out group-hover:scale-105"
                  src={item.image}
                  alt={item.name}
                />
              </div>

              <h2 className="p-2 text-center text-lg font-light sm:text-xl lg:text-2xl">
                {item.name}
              </h2>
            </div>
          );
        })}
      </div>
    </section>
  );
}