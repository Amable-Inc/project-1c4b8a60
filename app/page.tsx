import Image from "next/image";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Classic Leather Sneakers",
      price: "$129.99",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop",
      category: "Sneakers"
    },
    {
      id: 2,
      name: "Urban Runner Pro",
      price: "$159.99",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
      category: "Running"
    },
    {
      id: 3,
      name: "Premium Canvas High-Tops",
      price: "$89.99",
      image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=800&fit=crop",
      category: "Casual"
    },
    {
      id: 4,
      name: "Sport Performance Elite",
      price: "$179.99",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=800&fit=crop",
      category: "Athletic"
    }
  ];

  const features = [
    {
      title: "Premium Quality",
      description: "Handcrafted with the finest materials for lasting durability",
      icon: "✨"
    },
    {
      title: "Comfort First",
      description: "Ergonomic design ensures all-day comfort",
      icon: "🎯"
    },
    {
      title: "Free Shipping",
      description: "Complimentary shipping on orders over $100",
      icon: "🚚"
    },
    {
      title: "Easy Returns",
      description: "30-day hassle-free return policy",
      icon: "↩️"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900">StepUp</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#products" className="text-gray-700 hover:text-gray-900 transition">Shop</a>
              <a href="#features" className="text-gray-700 hover:text-gray-900 transition">Features</a>
              <a href="#about" className="text-gray-700 hover:text-gray-900 transition">About</a>
            </div>
            <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
              Cart (0)
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Step Into Style & Comfort
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Discover our curated collection of premium footwear designed for the modern lifestyle. Every step matters.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition">
                  Shop Collection
                </button>
                <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-900 hover:text-white transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&h=1000&fit=crop"
                alt="Featured Shoes"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Featured Collection</h3>
            <p className="text-xl text-gray-600">Handpicked styles for every occasion</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative h-80 bg-gray-100 rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-xl transition">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.category}
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h4>
                <p className="text-xl font-bold text-gray-900">{product.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Why Choose StepUp?</h3>
            <p className="text-xl text-gray-600">Experience the difference</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Upgrade Your Style?
          </h3>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of satisfied customers who trust StepUp for their footwear needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition">
              Start Shopping
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="text-white text-lg font-semibold mb-4">StepUp</h5>
              <p className="text-sm">Premium footwear for the modern lifestyle.</p>
            </div>
            <div>
              <h6 className="text-white font-semibold mb-4">Shop</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">All Products</a></li>
                <li><a href="#" className="hover:text-white transition">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white transition">Best Sellers</a></li>
                <li><a href="#" className="hover:text-white transition">Sale</a></li>
              </ul>
            </div>
            <div>
              <h6 className="text-white font-semibold mb-4">Support</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition">Returns</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h6 className="text-white font-semibold mb-4">Company</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 StepUp. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
