import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/product.service';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      setLoading(true);
      // For now, just get first few products as featured
      const data = await productService.getProducts({ limit: 6 });
      setFeaturedProducts(data.products || []);
    } catch (error) {
      console.error('Failed to load featured products:', error);
      // Set mock data for demo purposes
      setFeaturedProducts(getMockProducts());
    } finally {
      setLoading(false);
    }
  };

  const getMockProducts = () => [
    {
      id: 1,
      name: 'Premium Bedsheet Set - 300 TC',
      slug: 'premium-bedsheet-300tc',
      price: 4999,
      description: 'Luxurious 300 thread count cotton bedsheet set',
      images: [],
      category: 'Bedsheets',
    },
    {
      id: 2,
      name: 'Classic Duvet Cover',
      slug: 'classic-duvet-cover',
      price: 3499,
      description: 'Soft and cozy duvet cover for ultimate comfort',
      images: [],
      category: 'Duvets',
    },
    {
      id: 3,
      name: 'Bath Towel Set - Premium',
      slug: 'bath-towel-premium',
      price: 2999,
      description: 'Absorbent and soft premium bath towels',
      images: [],
      category: 'Bath Linens',
    },
    {
      id: 4,
      name: 'Glace Cotton Bedsheet - 140 GSM',
      slug: 'glace-cotton-140gsm',
      price: 2499,
      description: 'Lightweight and breathable glace cotton',
      images: [],
      category: 'Bedsheets',
    },
    {
      id: 5,
      name: 'Hotel Collection Pillows',
      slug: 'hotel-collection-pillows',
      price: 1999,
      description: 'Premium hotel-quality pillows',
      images: [],
      category: 'Pillows',
    },
    {
      id: 6,
      name: 'Classic Bedsheet Set - 210 TC',
      slug: 'classic-bedsheet-210tc',
      price: 3499,
      description: 'Comfortable 210 thread count bedsheet set',
      images: [],
      category: 'Bedsheets',
    },
  ];

  const collections = [
    {
      name: 'Premium Collection',
      description: '300 TC - Ultimate luxury',
      thread: '300 Thread Count',
      image: '🌟',
      color: 'bg-gradient-to-br from-primary-50 to-primary-100',
    },
    {
      name: 'Classic Collection',
      description: '210 TC - Everyday comfort',
      thread: '210 Thread Count',
      image: '✨',
      color: 'bg-gradient-to-br from-neutral-50 to-neutral-100',
    },
    {
      name: 'Glace Cotton',
      description: '140/120 GSM - Breathable & light',
      thread: '140/120 GSM',
      image: '🍃',
      color: 'bg-gradient-to-br from-green-50 to-green-100',
    },
  ];

  const colors = [
    { name: 'White', hex: '#FFFFFF', border: true },
    { name: 'Ivory', hex: '#FFFFF0' },
    { name: 'Beige', hex: '#F5F5DC' },
    { name: 'Grey', hex: '#808080' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Maroon', hex: '#800000' },
    { name: 'Green', hex: '#228B22' },
    { name: 'Peach', hex: '#FFE5B4' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-neutral-50 py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold text-primary-600 bg-primary-100 px-4 py-2 rounded-full">
                Direct From Manufacturer
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gradient mb-6">
              Premium Linens,
              <br />
              Crafted for Comfort
            </h1>
            <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
              Experience luxury bedsheets, soft bath linens, and cozy duvets. 
              Made in India with the finest materials since 2019.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/products">
                <Button size="lg">
                  Shop Now
                </Button>
              </Link>
              <Link to="/booking">
                <Button variant="secondary" size="lg">
                  Book Bulk Order
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
              <p className="text-sm text-neutral-600">Made in India with finest materials</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">Factory Direct</h3>
              <p className="text-sm text-neutral-600">No middlemen, best prices</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">Bulk Orders</h3>
              <p className="text-sm text-neutral-600">Special pricing for hotels & hospitals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">GST Registered</h3>
              <p className="text-sm text-neutral-600">Verified & trusted since 2019</p>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4">Our Collections</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Three carefully curated collections to suit every need and budget
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <div
                key={index}
                className={`${collection.color} rounded-3xl p-8 text-center transition-transform hover:scale-105`}
              >
                <div className="text-5xl mb-4">{collection.image}</div>
                <h3 className="text-2xl font-display font-bold mb-2">{collection.name}</h3>
                <p className="text-neutral-700 mb-2">{collection.description}</p>
                <p className="text-sm font-semibold text-primary-600">{collection.thread}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold mb-2">Featured Products</h2>
              <p className="text-neutral-600">Discover our most popular items</p>
            </div>
            <Link to="/products">
              <Button variant="ghost">View All →</Button>
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.slug}`}
                  className="card card-hover group"
                >
                  <div className="aspect-square bg-neutral-100 rounded-2xl mb-4 flex items-center justify-center overflow-hidden">
                    {product.images && product.images[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-6xl">🛏️</div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-primary-600 font-medium mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary-600">
                        ₹{product.price?.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Available Colors */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4">8 Exclusive Colors</h2>
            <p className="text-neutral-600">
              Choose from our carefully selected color palette
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {colors.map((color, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-20 h-20 rounded-full mb-2 shadow-lg hover:scale-110 transition-transform cursor-pointer ${
                    color.border ? 'border-2 border-neutral-300' : ''
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
                <p className="text-sm font-medium text-neutral-700">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-display font-bold mb-4">
            Need Bulk Orders?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Special pricing for hotels, hospitals, and businesses. Get a custom quote today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/booking">
              <Button variant="secondary" size="lg">
                Request Quote
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="ghost" size="lg" className="text-white border-white hover:bg-white/10">
                Contact Us
              </Button>
            </Link>
          </div>
          <div className="mt-8 pt-8 border-t border-primary-500">
            <p className="text-primary-100">
              📧 hello@rinencorp.com  |  📱 +91 9811-820-186  |  📍 Greater Kailash - I, New Delhi
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
