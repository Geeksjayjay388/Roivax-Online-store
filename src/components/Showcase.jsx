import React from 'react';

const categories = ['Electronics', 'Books', 'Clothing', 'Home', 'Fitness', 'Toys'];

const items = [
  {
    id: 1,
    name: 'Smartphone',
    description: 'Latest-gen device with AI-powered camera and ultra-fast charging.',
    price: 799,
    height: 'h-48',
  },
  {
    id: 2,
    name: 'Yoga Mat',
    description: 'Eco-friendly, non-slip mat perfect for home workouts and meditation.',
    price: 45,
    height: 'h-32',
  },
  {
    id: 3,
    name: 'Novel',
    description: 'Award-winning sci-fi thriller with immersive storytelling.',
    price: 19,
    height: 'h-64',
  },
  {
    id: 4,
    name: 'Headphones',
    description: 'Noise-cancelling, wireless headphones with deep bass and crisp highs.',
    price: 129,
    height: 'h-40',
  },
  {
    id: 5,
    name: 'Sneakers',
    description: 'Lightweight, breathable sneakers designed for comfort and style.',
    price: 89,
    height: 'h-56',
  },
  {
    id: 6,
    name: 'Coffee Maker',
    description: 'Smart brewer with programmable settings and thermal carafe.',
    price: 149,
    height: 'h-36',
  },
];

const Showcase = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Aside: Categories */}
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-xl p-6 border-r border-cyan-500">
        <h2 className="text-2xl font-bold mb-6 tracking-wide text-cyan-400">Categories</h2>
        <ul className="space-y-4">
  {categories.map((cat, idx) => {
    const icons = {
      Electronics: "https://img.icons8.com/fluency/48/electronics.png",
      Books: "https://img.icons8.com/fluency/48/book.png",
      Clothing: "https://img.icons8.com/fluency/48/clothes.png",
      Home: "https://img.icons8.com/fluency/48/home.png",
      Fitness: "https://img.icons8.com/fluency/48/dumbbell.png",
      Toys: "https://img.icons8.com/fluency/48/toys.png",
    };

    return (
      <li
        key={idx}
        className="relative group cursor-pointer px-4 py-2 rounded-md bg-gray-800 hover:bg-cyan-600 transition duration-300 ease-in-out hover:scale-[1.02] hover:shadow-lg flex items-center space-x-3"
      >
        <img src={icons[cat]} alt={`${cat} icon`} className="w-6 h-6" />
        <span className="group-hover:text-white text-cyan-300 font-medium">{cat}</span>
        <span className="absolute left-0 top-0 w-full h-full rounded-md opacity-0 group-hover:opacity-20 bg-cyan-400 blur-sm transition"></span>
      </li>
    );
  })}
</ul>

      </aside>

      {/* Main Content: Latest Items */}
      <main className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-3 bg-gradient-to-br from-gray-950 to-gray-900 text-white">

  {items.map((item) => (
    <div
      key={item.id}
      className="relative group bg-gray-800 rounded-lg p-4 shadow-md border border-cyan-500 hover:border-cyan-400 transition duration-300 hover:scale-[1.015] flex flex-col justify-between h-[320px]"
    >
      {/* Glow ring */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-20 bg-cyan-400 blur-md pointer-events-none transition"></div>

      {/* Image */}
      <div className="mb-3 overflow-hidden rounded-md">
        <img
          src={`https://via.placeholder.com/300x200?text=${item.name}`}
          alt={item.name}
          className="w-full h-28 object-cover rounded-md transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Title & Description */}
      <div>
        <h3 className="text-lg font-semibold text-cyan-300 mb-1 tracking-wide">{item.name}</h3>
        <p className="text-s text-white mb-2 line-clamp-2">{item.description}</p>
      </div>

      {/* Price & Button */}
      <div className="flex items-center justify-between mt-2">
        <span className="text-lg font-bold text-green-400">${item.price}</span>
        <button className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white font-extrabold text-sm rounded-md shadow-sm transition duration-300 hover:shadow-md hover:scale-105 hover:ring-2 hover:ring-cyan-300">
          Add to Cart
        </button>
      </div>
    </div>
  ))}
</main>

    </div>
  );
};

export default Showcase;
