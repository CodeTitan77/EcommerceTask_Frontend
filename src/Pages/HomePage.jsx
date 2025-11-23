import React from 'react'
import Navbar from '../Components/Navbar1';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate=useNavigate();
   
  const categoryCards = [
  {
  title: "All Products",
  description: "Browse our complete collection of quality products",
  image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500",
  category: "Clothing",
  destination: "All"
},
  {
    title: "Trending Clothes",
    description: "Elegant styles and trendy outfits for every occasion",
    image: "https://plus.unsplash.com/premium_photo-1682095664848-014a0a2bfd8a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    category: "Clothing",
   destination:"Clothing",
  },
  {
    title: "Electronics & Gadgets",
    description: "Latest tech devices and smart home innovations",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
    category: "Electronics",
    destination:"Electronics",
  },
  {
    title: "Books & Literature",
    description: "Explore our curated collection of bestselling books",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
    category: "Books",
        destination:"Books",
  },
  {
    title: "Home Furniture",
    description: "Transform your space with premium furniture pieces",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
    category: "Furniture",
        destination:"Furniture",
  },
  {
    title: "Art & Decor",
    description: "Classic and contemporary artwork for your walls",
    image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=500",
    category: "Art",
     destination:"Art",
  }
];
const clickHandler=(destination)=>{
  navigate(`/product/${destination}`);

}
  return (
    <div>
      <Navbar/>
      
      {/* Welcome Section */}
      <div className="text-center py-6 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wider drop-shadow-lg">
          Welcome to Shopify
        </h1>
        <p className="text-white text-lg mt-2 font-light">Your ultimate shopping destination</p>
      </div>

      {/* Hero Carousel */}
      <div className="px-4 py-6">
        <div className="carousel rounded-box h-[300px] sm:h-[400px] lg:h-[500px] w-full shadow-2xl">
          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1200"
              alt="Men's Clothing"
              className="w-full object-cover"
            />
          </div>
          
          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200"
              alt="Women's Clothing"
              className="w-full object-cover"
            />
          </div>
          
          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=1200"
              alt="Kids' Clothing"
              className="w-full object-cover"
            />
          </div>
          
          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200"
              alt="Electronics"
              className="w-full object-cover"
            />
          </div>
          
          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=1200"
              alt="Books"
              className="w-full object-cover"
            />
          </div>
          
          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200"
              alt="Furniture"
              className="w-full object-cover"
            />
          </div>
          
          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=1200"
              alt="Classic Art"
              className="w-full object-cover"
            />
          </div>

          <div className="carousel-item w-full">
            <img
              src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200"
              alt="Starry Night"
              className="w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="px-4 py-8 bg-base-200">
        <h2 className="text-4xl md:text-5xl py-3 font-bold text-center mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Shop by Categories
        </h2>
        <p className="text-center text-gray-600 mb-8 text-lg font-light">Discover our premium collections</p>
        
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto'>
          {categoryCards.map((card, index) => (
            <div onClick={()=>clickHandler(card.destination)}key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
              <figure className="h-64 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-2xl font-bold text-gray-800">{card.title}</h2>
                <p className="flex-grow text-gray-600">{card.description}</p>
              <div className="card-actions justify-center mt-4">
  <button className="btn bg-blue-500 hover:bg-blue-600 text-white border-none text-sm px-6 py-2 h-auto min-h-[3rem]">
    Explore →
  </button>
</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage