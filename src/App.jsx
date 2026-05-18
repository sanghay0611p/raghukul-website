export default function RaghukulHomepage() {
  const categories = [
    {
      title: 'Men Collection',
      image:
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Women Collection',
      image:
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Festive Wear',
      image:
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const products = [
    {
      name: 'Premium Kurta Set',
      price: '₹2,499',
      image:
        'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Elegant Casual Shirt',
      price: '₹1,699',
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Luxury Saree Collection',
      price: '₹4,999',
      image:
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="bg-[#f8f5f0] text-black min-h-screen font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-[0.3em] uppercase">
              Raghukul
            </h1>
          </div>

          <div className="hidden md:flex gap-10 text-sm uppercase tracking-wider">
            <a href="#" className="hover:text-gray-500 transition">
              Home
            </a>
            <a href="#" className="hover:text-gray-500 transition">
              Collections
            </a>
            <a href="#" className="hover:text-gray-500 transition">
              About
            </a>
            <a href="#" className="hover:text-gray-500 transition">
              Contact
            </a>
          </div>

          <button className="bg-black text-white px-5 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Visit Store
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop"
          alt="fashion"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <p className="uppercase tracking-[0.4em] text-sm mb-4 text-gray-200">
            Premium Fashion Collection
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Timeless Style
            <br />
            Crafted for Elegance
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Discover premium ethnic and modern fashion curated for every
            occasion at Raghukul Clothing.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300">
              Explore Collection
            </button>

            <button className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-gray-500 mb-3 text-sm">
            Our Collections
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Curated Fashion Categories
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl shadow-xl h-[500px]"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl font-bold mb-3">{category.title}</h3>
                <button className="border border-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition">
                  View Collection
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-gray-500 mb-3 text-sm">
              Featured Products
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Best Selling Styles
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-[#faf7f2] rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between mt-5">
                    <p className="text-xl font-bold">{product.price}</p>

                    <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Banner */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto rounded-[40px] overflow-hidden relative">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop"
            alt="fashion"
            className="w-full h-[600px] object-cover"
          />

          <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center px-6">
            <div className="text-white max-w-3xl">
              <p className="uppercase tracking-[0.3em] text-sm mb-4">
                New Arrival 2026
              </p>

              <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Redefining Traditional Fashion
              </h2>

              <p className="text-lg text-gray-200 mb-8">
                Premium quality fabrics, elegant tailoring, and timeless
                craftsmanship designed for modern India.
              </p>

              <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300">
                Explore Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-gray-500 mb-3 text-sm">
            Customer Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Loved by Our Customers
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Excellent collection and premium quality. Truly elegant designs.',
              'Beautiful store experience with trendy and traditional fashion.',
              'Amazing festive wear collection with premium finishing.',
            ].map((review, index) => (
              <div
                key={index}
                className="bg-[#faf7f2] p-8 rounded-3xl shadow-md"
              >
                <div className="text-5xl mb-4">“</div>
                <p className="text-gray-700 leading-relaxed">{review}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-3xl font-bold tracking-[0.2em] uppercase mb-4">
              Raghukul
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Premium fashion destination bringing elegant ethnic and modern
              collections to Nagpur.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Collections</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Men Fashion</li>
              <li>Women Fashion</li>
              <li>Festive Wear</li>
              <li>New Arrivals</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Store</h4>
            <ul className="space-y-2 text-gray-400">
              <li>About Us</li>
              <li>Our Collection</li>
              <li>Contact</li>
              <li>Location</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Nagpur, Maharashtra</li>
              <li>+91 98765 43210</li>
              <li>raghukulfashion@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-14 pt-8 text-center text-gray-500 text-sm">
          © 2026 Raghukul Clothing. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
