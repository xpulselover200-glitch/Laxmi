import React, { useState, useMemo } from 'react';
import { 
  ShoppingBasket, 
  Search, 
  Phone, 
  MapPin, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  Facebook, 
  Instagram, 
  Twitter,
  Truck,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { products, Product } from './data/products';

type Page = 'home' | 'products' | 'about' | 'contact';

const WHATSAPP_NUMBER = "919876543210"; // Placeholder Indian number

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const featuredProducts = useMemo(() => products.slice(0, 4), []);

  const openWhatsApp = (productName?: string) => {
    const message = productName 
      ? `Hello, I want to order ${productName}`
      : "Hello, I'm interested in ordering groceries from Sri Lakshmi Kirana Store.";
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const NavLink = ({ page, label }: { page: Page, label: string }) => (
    <button
      onClick={() => {
        setCurrentPage(page);
        setIsMenuOpen(false);
      }}
      className={`px-4 py-2 text-sm font-medium transition-colors ${
        currentPage === page ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-600 hover:text-emerald-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="bg-emerald-600 p-2 rounded-lg mr-2">
                <ShoppingBasket className="text-white h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Sri Lakshmi <span className="text-orange-500">Kirana</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-4">
              <NavLink page="home" label="Home" />
              <NavLink page="products" label="Products" />
              <NavLink page="about" label="About Us" />
              <NavLink page="contact" label="Contact" />
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => openWhatsApp()}
                className="hidden sm:flex items-center bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Order Now
              </button>
              
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 text-gray-600"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
                <NavLink page="home" label="Home" />
                <NavLink page="products" label="Products" />
                <NavLink page="about" label="About Us" />
                <NavLink page="contact" label="Contact" />
                <button 
                  onClick={() => openWhatsApp()}
                  className="mt-4 flex items-center justify-center bg-emerald-600 text-white px-4 py-3 rounded-xl text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Order on WhatsApp
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main>
        {currentPage === 'home' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1920" 
                  alt="Grocery background"
                  className="w-full h-full object-cover brightness-50"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-5xl md:text-7xl font-bold leading-tight mb-4"
                >
                  Fresh Groceries <br />
                  <span className="text-orange-400">At Your Doorstep</span>
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl"
                >
                  Quality daily essentials, fresh fruits, and vegetables delivered straight from our store to your home.
                </motion.p>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <button 
                    onClick={() => setCurrentPage('products')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl flex items-center justify-center"
                  >
                    Browse Products
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => openWhatsApp()}
                    className="bg-white hover:bg-gray-100 text-emerald-800 px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl flex items-center justify-center border-2 border-emerald-600"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Order
                  </button>
                </motion.div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-emerald-50 border border-emerald-100">
                    <div className="bg-emerald-600 p-4 rounded-full mb-4">
                      <Truck className="text-white h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
                    <p className="text-gray-600">Quick home delivery within your neighborhood in record time.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-orange-50 border border-orange-100">
                    <div className="bg-orange-500 p-4 rounded-full mb-4">
                      <ShieldCheck className="text-white h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Quality Assured</h3>
                    <p className="text-gray-600">We handpick every item to ensure you get only the freshest produce.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-emerald-50 border border-emerald-100">
                    <div className="bg-emerald-600 p-4 rounded-full mb-4">
                      <Clock className="text-white h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Open Daily</h3>
                    <p className="text-gray-600">Serving you from 7:00 AM to 10:00 PM every single day.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Products */}
            <section className="py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
                    <p className="text-gray-600">Our most popular items this week</p>
                  </div>
                  <button 
                    onClick={() => setCurrentPage('products')}
                    className="text-emerald-600 font-bold flex items-center hover:underline"
                  >
                    View All <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {featuredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onOrder={openWhatsApp} />
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {currentPage === 'products' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Browse our wide range of fresh groceries and daily essentials.</p>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4 mb-12">
                <div className="relative flex-grow">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input 
                    type="text" 
                    placeholder="Search for fruits, vegetables, rice..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-6 py-4 rounded-2xl whitespace-nowrap font-semibold transition-all shadow-sm ${
                        selectedCategory === category 
                          ? 'bg-emerald-600 text-white shadow-emerald-200' 
                          : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onOrder={openWhatsApp} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="bg-gray-100 p-6 rounded-full inline-block mb-4">
                    <Search className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">No products found</h3>
                  <p className="text-gray-600">Try searching for something else or change the category.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {currentPage === 'about' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-6">About <span className="text-emerald-600">Sri Lakshmi Kirana</span></h1>
                  <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                    <p>
                      Sri Lakshmi Kirana Store has been serving our local community for over 15 years. What started as a small neighborhood shop has grown into a trusted destination for fresh groceries and daily essentials.
                    </p>
                    <p>
                      We believe in the traditional "Kirana" values of trust, personal service, and quality. Every product in our store is hand-selected to ensure it meets the highest standards of freshness and purity.
                    </p>
                    <p>
                      Our mission is to make grocery shopping easy and accessible for everyone. With our new WhatsApp ordering system, you can now get your favorite groceries delivered to your doorstep with just a simple message.
                    </p>
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-6">
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                      <h4 className="text-2xl font-bold text-emerald-600">15+</h4>
                      <p className="text-gray-500">Years of Service</p>
                    </div>
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                      <h4 className="text-2xl font-bold text-orange-500">5000+</h4>
                      <p className="text-gray-500">Happy Customers</p>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&q=80&w=800" 
                    alt="Store interior" 
                    className="rounded-3xl shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs">
                    <p className="italic text-gray-600">"Quality groceries and friendly service is our promise to you."</p>
                    <p className="mt-2 font-bold text-gray-900">— Store Owner</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'contact' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Have questions or want to place an order? Get in touch with us today.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="bg-emerald-100 p-4 rounded-full mb-6">
                    <Phone className="text-emerald-600 h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Phone</h3>
                  <p className="text-gray-600">+91 98765 43210</p>
                  <p className="text-gray-600">+91 91234 56789</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="bg-orange-100 p-4 rounded-full mb-6">
                    <MapPin className="text-orange-500 h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Address</h3>
                  <p className="text-gray-600">123, Market Road, Gandhi Nagar</p>
                  <p className="text-gray-600">Bengaluru, Karnataka - 560001</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="bg-emerald-100 p-4 rounded-full mb-6">
                    <MessageCircle className="text-emerald-600 h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                  <p className="text-gray-600">Available 7 AM - 10 PM</p>
                  <button 
                    onClick={() => openWhatsApp()}
                    className="mt-4 text-emerald-600 font-bold hover:underline"
                  >
                    Click to Chat
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-8 md:p-12">
                    <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Your Name" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Your Phone" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                        <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="How can we help you?"></textarea>
                      </div>
                      <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all">
                        Send Message
                      </button>
                    </form>
                  </div>
                  <div className="h-[400px] md:h-auto bg-gray-200">
                    {/* Placeholder for Google Map */}
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.921503761841!2d77.5816!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1647520000000!5m2!1sen!2sin" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen 
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <div className="bg-emerald-600 p-2 rounded-lg mr-2">
                  <ShoppingBasket className="text-white h-6 w-6" />
                </div>
                <span className="text-xl font-bold tracking-tight">
                  Sri Lakshmi <span className="text-orange-500">Kirana</span>
                </span>
              </div>
              <p className="text-gray-400 mb-6">
                Your neighborhood grocery store providing fresh and quality products for over 15 years.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 transition-colors"><Facebook className="h-5 w-5" /></a>
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 transition-colors"><Instagram className="h-5 w-5" /></a>
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 transition-colors"><Twitter className="h-5 w-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-emerald-400 transition-colors">Home</button></li>
                <li><button onClick={() => setCurrentPage('products')} className="hover:text-emerald-400 transition-colors">Products</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-emerald-400 transition-colors">About Us</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-emerald-400 transition-colors">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Categories</h4>
              <ul className="space-y-4 text-gray-400">
                <li><button onClick={() => {setCurrentPage('products'); setSelectedCategory('Fruits & Vegetables')}} className="hover:text-emerald-400 transition-colors">Fruits & Vegetables</button></li>
                <li><button onClick={() => {setCurrentPage('products'); setSelectedCategory('Rice & Grains')}} className="hover:text-emerald-400 transition-colors">Rice & Grains</button></li>
                <li><button onClick={() => {setCurrentPage('products'); setSelectedCategory('Dairy Products')}} className="hover:text-emerald-400 transition-colors">Dairy Products</button></li>
                <li><button onClick={() => {setCurrentPage('products'); setSelectedCategory('Snacks & Beverages')}} className="hover:text-emerald-400 transition-colors">Snacks & Beverages</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Store Info</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 text-emerald-500 shrink-0" />
                  <span>123, Market Road, Gandhi Nagar, Bengaluru - 560001</span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-emerald-500 shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center">
                  <Clock className="h-5 w-5 mr-3 text-emerald-500 shrink-0" />
                  <span>7:00 AM - 10:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Sri Lakshmi Kirana Store. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button 
        onClick={() => openWhatsApp()}
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
      </button>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  onOrder: (name?: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onOrder }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-emerald-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {product.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-2xl font-black text-emerald-600 mb-6">{product.price}</p>
        <button 
          onClick={() => onOrder(product.name)}
          className="w-full flex items-center justify-center bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white py-3 rounded-2xl font-bold transition-all border border-emerald-100"
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          Order Now
        </button>
      </div>
    </motion.div>
  );
};
