const productsData = [
  {
    id: 1,
    name: "Modern Lounge Chair",
    category: "Furniture",
    price: 24999,
    oldPrice: 29999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80",
    description:
      "A comfortable modern lounge chair designed for elegant and relaxing interiors.",
    isNew: true,
  },

  {
    id: 2,
    name: "Minimalist Sofa",
    category: "Furniture",
    price: 45999,
    oldPrice: 52999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    description:
      "A stylish minimalist sofa perfect for modern living rooms.",
    isNew: false,
  },

  {
    id: 3,
    name: "Wooden Coffee Table",
    category: "Furniture",
    price: 12999,
    oldPrice: 15999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1759722667693-6c56f6243528?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFdvb2RlbiUyMENvZmZlZSUyMFRhYmxlfGVufDB8MnwwfHx8MA%3D%3D",
    description:
      "Elegant wooden coffee table with a clean and natural design.",
    isNew: true,
  },

  {
    id: 4,
    name: "Modern Floor Lamp",
    category: "Lighting",
    price: 6999,
    oldPrice: 8999,
    rating: 4.5,
    image:
      "https://plus.unsplash.com/premium_photo-1682402665354-47f253ce0060?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGFtcHN8ZW58MHwyfDB8fHww",
    description:
      "A modern floor lamp that adds warmth and character to any room.",
    isNew: false,
  },

  {
    id: 5,
    name: "Minimal Table Lamp",
    category: "Lighting",
    price: 3499,
    oldPrice: 4999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    description:
      "Simple and elegant table lamp for your bedroom or workspace.",
    isNew: true,
  },

  {
    id: 6,
    name: "Decorative Wall Mirror",
    category: "Wall Decor",
    price: 5999,
    oldPrice: 7999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80",
    description:
      "A stylish decorative mirror that makes your interior look spacious.",
    isNew: false,
  },

  {
    id: 7,
    name: "Abstract Wall Art",
    category: "Wall Decor",
    price: 4999,
    oldPrice: 6999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=800&q=80",
    description:
      "Modern abstract artwork to give your walls a unique personality.",
    isNew: true,
  },

  {
    id: 8,
    name: "Modern Area Rug",
    category: "Rugs",
    price: 8999,
    oldPrice: 11999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80",
    description:
      "Soft and elegant area rug for living rooms and bedrooms.",
    isNew: false,
  },

  {
    id: 9,
    name: "Indoor Monstera Plant",
    category: "Plants",
    price: 1999,
    oldPrice: 2499,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80",
    description:
      "Beautiful indoor plant to bring a natural touch to your home.",
    isNew: true,
  },

  {
    id: 10,
    name: "Ceramic Flower Vase",
    category: "Accessories",
    price: 2499,
    oldPrice: 3499,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    description:
      "A beautiful ceramic vase for flowers and interior decoration.",
    isNew: false,
  },

  {
    id: 11,
    name: "Decorative Cushion",
    category: "Accessories",
    price: 1299,
    oldPrice: 1799,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
    description:
      "Soft decorative cushion to add comfort and style to your sofa.",
    isNew: false,
  },

  {
    id: 12,
    name: "Modern Bookshelf",
    category: "Furniture",
    price: 15999,
    oldPrice: 19999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80",
    description:
      "Modern bookshelf for displaying books, plants and decorative objects.",
    isNew: true,
  },

  {
    id: 13,
    name: "Round Dining Table",
    category: "Furniture",
    price: 29999,
    oldPrice: 34999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    description:
      "A modern round dining table designed for elegant dining spaces.",
    isNew: false,
  },

  {
    id: 14,
    name: "Pendant Ceiling Light",
    category: "Lighting",
    price: 7499,
    oldPrice: 9999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=800&q=80",
    description:
      "Stylish pendant light that creates a warm atmosphere.",
    isNew: true,
  },

  {
    id: 15,
    name: "Decorative Candle",
    category: "Accessories",
    price: 899,
    oldPrice: 1299,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    description:
      "A beautiful decorative candle for creating a cozy atmosphere.",
    isNew: false,
  },

  {
    id: 16,
    name: "Modern Armchair",
    category: "Furniture",
    price: 18999,
    oldPrice: 22999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80",
    description:
      "A comfortable armchair with a modern and elegant design.",
    isNew: true,
  },

  {
    id: 17,
    name: "Decorative Plant Pot",
    category: "Plants",
    price: 1499,
    oldPrice: 1999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
    description:
      "Minimal plant pot designed for modern interiors.",
    isNew: false,
  },

  {
    id: 18,
    name: "Luxury Side Table",
    category: "Furniture",
    price: 8999,
    oldPrice: 11999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1637412816281-f80ec9948fea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fEx1eHVyeSUyMFNpZGUlMjBUYWJsZXxlbnwwfDJ8MHx8fDA%3D",
    description:
      "Compact side table with a luxurious modern design.",
    isNew: true,
  },

  {
    id: 19,
    name: "Boho Wall Basket",
    category: "Wall Decor",
    price: 2999,
    oldPrice: 3999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    description:
      "Beautiful wall basket decor inspired by natural boho interiors.",
    isNew: false,
  },

  {
    id: 20,
    name: "Luxury Bedroom Lamp",
    category: "Lighting",
    price: 4499,
    oldPrice: 5999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80",
    description:
      "Elegant bedroom lamp for creating a calm and relaxing environment.",
    isNew: true,
  },
    {
    id: 21,
    name: "Velvet Accent Chair",
    category: "Furniture",
    price: 16999,
    oldPrice: 21999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80",
    description:
      "A soft velvet accent chair that brings comfort and elegance to modern interiors.",
    isNew: true,
  },

  {
    id: 22,
    name: "Marble Side Table",
    category: "Furniture",
    price: 10999,
    oldPrice: 13999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1649011327045-624a1bd2c3e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFyYmxlJTIwU2lkZSUyMFRhYmxlfGVufDB8MnwwfHx8MA%3D%3D",
    description:
      "A stylish marble side table with a premium finish for contemporary spaces.",
    isNew: false,
  },

  {
    id: 23,
    name: "Wooden Dining Chair",
    category: "Furniture",
    price: 5999,
    oldPrice: 7999,
    rating: 4.5,
    image:
      "https://plus.unsplash.com/premium_photo-1681487772142-e97e8c90a6c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFdvb2RlbiUyMERpbmluZyUyMENoYWlyfGVufDB8MnwwfHx8MA%3D%3D",
    description:
      "A classic wooden dining chair designed for comfortable and stylish dining spaces.",
    isNew: true,
  },

  {
    id: 24,
    name: "Modern TV Console",
    category: "Furniture",
    price: 22999,
    oldPrice: 27999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    description:
      "A modern TV console with a clean design for organized living rooms.",
    isNew: false,
  },

  {
    id: 25,
    name: "Geometric Wall Clock",
    category: "Wall Decor",
    price: 2499,
    oldPrice: 3499,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80",
    description:
      "A modern geometric wall clock that combines functionality with artistic design.",
    isNew: true,
  },

  {
    id: 26,
    name: "Minimal Wall Shelf",
    category: "Wall Decor",
    price: 2999,
    oldPrice: 3999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80",
    description:
      "A simple wall shelf for displaying books, plants, and decorative objects.",
    isNew: false,
  },

  {
    id: 27,
    name: "Round Decorative Mirror",
    category: "Wall Decor",
    price: 6999,
    oldPrice: 8999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80",
    description:
      "A round decorative mirror that adds brightness and elegance to your interiors.",
    isNew: true,
  },

  {
    id: 28,
    name: "Handwoven Area Rug",
    category: "Rugs",
    price: 7999,
    oldPrice: 9999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1760519663238-6cfdf81416db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SGFuZHdvdmVuJTIwQXJlYSUyMFJ1Z3xlbnwwfDJ8MHx8fDA%3D",
    description:
      "A soft handwoven rug designed to add warmth and texture to your living space.",
    isNew: false,
  },

  {
    id: 29,
    name: "Bohemian Floor Rug",
    category: "Rugs",
    price: 6499,
    oldPrice: 8499,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=80",
    description:
      "A beautiful bohemian rug that creates a cozy and stylish atmosphere.",
    isNew: true,
  },

  {
    id: 30,
    name: "Snake Indoor Plant",
    category: "Plants",
    price: 1799,
    oldPrice: 2299,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1594380026562-f12cdf564834?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEluZG9vciUyMFBsYW50fGVufDB8MnwwfHx8MA%3D%3D",
    description:
      "A low-maintenance indoor plant that adds freshness and natural beauty to your home.",
    isNew: false,
  },

  {
    id: 31,
    name: "Decorative Ceramic Pot",
    category: "Plants",
    price: 1299,
    oldPrice: 1799,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
    description:
      "A stylish ceramic pot perfect for displaying beautiful indoor plants.",
    isNew: true,
  },

  {
    id: 32,
    name: "Woven Storage Basket",
    category: "Accessories",
    price: 1999,
    oldPrice: 2799,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80",
    description:
      "A natural woven basket for stylishly organizing blankets and everyday essentials.",
    isNew: false,
  },

  {
    id: 33,
    name: "Decorative Glass Vase",
    category: "Accessories",
    price: 1899,
    oldPrice: 2499,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80",
    description:
      "A beautiful glass vase that adds a delicate and elegant touch to any room.",
    isNew: true,
  },

  {
    id: 34,
    name: "Luxury Cushion Set",
    category: "Accessories",
    price: 2499,
    oldPrice: 3499,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1597949501530-833e5c97bf4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bHV4dXJ5JTIwY3VzaGlvbiUyMHNldHxlbnwwfDJ8MHx8fDA%3D",
    description:
      "A comfortable cushion set designed to enhance the beauty of your sofa and living room.",
    isNew: false,
  },

  {
    id: 35,
    name: "Decorative Table Sculpture",
    category: "Accessories",
    price: 3299,
    oldPrice: 4499,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=800&q=80",
    description:
      "A modern decorative sculpture that adds an artistic and luxurious touch to your interior.",
    isNew: true,
  },
];

export default productsData;