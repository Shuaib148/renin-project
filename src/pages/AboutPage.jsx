import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const AboutPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-display font-bold text-gradient mb-6">
              About Rinen Corporation
            </h1>
            <p className="text-xl text-neutral-600">
              Your trusted partner for premium linens since 2019
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Our Story</h2>
                <p className="text-neutral-600 mb-4">
                  Rinen Corporation was established in 2019 with a vision to provide premium quality 
                  linens directly from the manufacturer to customers across India. We are proud to be 
                  a <strong>100% Made in India</strong> brand, crafting every thread with care and precision.
                </p>
                <p className="text-neutral-600 mb-4">
                  As direct manufacturers, we eliminate the middlemen, ensuring that you get the best 
                  quality at the most competitive prices. Our products serve hotels, hospitals, and 
                  homes with equal commitment to excellence.
                </p>
                <p className="text-neutral-600">
                  With a GST registration (GSTIN: <strong>07AAICB2631D1Z4</strong>), we are a verified 
                  and trusted business partner you can rely on.
                </p>
              </div>
              <div className="bg-primary-100 rounded-3xl aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏭</div>
                  <p className="text-2xl font-display font-bold text-primary-700">Made in India</p>
                  <p className="text-primary-600">Since 2019</p>
                </div>
              </div>
            </div>

            {/* Our Values */}
            <div className="mb-16">
              <h2 className="text-3xl font-display font-bold mb-8 text-center">Our Core Values</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="card p-6 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">💎</span>
                  </div>
                  <h3 className="font-semibold text-xl mb-2">Quality First</h3>
                  <p className="text-neutral-600 text-sm">
                    We never compromise on quality. Every product is crafted with premium materials 
                    and rigorous quality checks.
                  </p>
                </div>
                <div className="card p-6 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🤝</span>
                  </div>
                  <h3 className="font-semibold text-xl mb-2">Customer Trust</h3>
                  <p className="text-neutral-600 text-sm">
                    Building lasting relationships through transparency, honesty, and exceptional service.
                  </p>
                </div>
                <div className="card p-6 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🌱</span>
                  </div>
                  <h3 className="font-semibold text-xl mb-2">Sustainability</h3>
                  <p className="text-neutral-600 text-sm">
                    Committed to eco-friendly practices and sustainable manufacturing processes.
                  </p>
                </div>
              </div>
            </div>

            {/* What We Offer */}
            <div className="mb-16">
              <h2 className="text-3xl font-display font-bold mb-8 text-center">What We Offer</h2>
              <div className="space-y-6">
                <div className="card p-6 flex items-start space-x-4">
                  <div className="text-3xl">🛏️</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Premium Bedsheets</h3>
                    <p className="text-neutral-600">
                      Luxurious bedsheets in 300 TC, 210 TC, and Glace Cotton (140/120 GSM) varieties. 
                      Available in 8 exclusive colors and multiple sizes.
                    </p>
                  </div>
                </div>
                <div className="card p-6 flex items-start space-x-4">
                  <div className="text-3xl">🛁</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Bath Linens</h3>
                    <p className="text-neutral-600">
                      Soft and absorbent bath towels, hand towels, and face towels crafted from premium cotton.
                    </p>
                  </div>
                </div>
                <div className="card p-6 flex items-start space-x-4">
                  <div className="text-3xl">🌙</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Duvets & Comforters</h3>
                    <p className="text-neutral-600">
                      Cozy and comfortable duvets perfect for all seasons, ensuring a good night's sleep.
                    </p>
                  </div>
                </div>
                <div className="card p-6 flex items-start space-x-4">
                  <div className="text-3xl">🏨</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Bulk Orders</h3>
                    <p className="text-neutral-600">
                      Special pricing for hotels, hospitals, and businesses. Custom solutions for your needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tagline */}
            <div className="text-center py-12 bg-gradient-to-br from-primary-50 to-neutral-50 rounded-3xl">
              <h2 className="text-4xl font-display font-bold text-gradient mb-4">
                "Comfort in Every Thread"
              </h2>
              <p className="text-neutral-600 mb-8 max-w-2xl mx-auto">
                This is more than just our tagline – it's our promise to you. Every product we create 
                is designed to bring comfort, quality, and satisfaction to your life.
              </p>
              <Link to="/products">
                <Button size="lg">Shop Our Collection</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
