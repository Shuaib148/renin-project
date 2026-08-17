import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { productService } from '../services/product.service';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sortBy: searchParams.get('sortBy') || 'newest',
  });

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts(filters);
      setProducts(data.products || []);
    } catch (error) {
      console.error('Failed to load products:', error);
      // Set mock data for demo purposes
      setProducts(getMockProducts());
    } finally {
      setLoading(false);
    }
  };

  const getMockProducts = () => [
    {
      id: 1,
      name: 'Premium Bedsheet Set - 300 TC - King Size',
      slug: 'premium-bedsheet-300tc-king',
      price: 4999,
      description: 'Luxurious 300 thread count cotton bedsheet set with 2 pillow covers',
      images: [],
      category: 'Bedsheets',
      inStock: true,
    },
    {
      id: 2,
      name: 'Premium Bedsheet Set - 300 TC - Queen Size',
      slug: 'premium-bedsheet-300tc-queen',
      price: 4499,
      description: 'Premium quality 300 TC cotton bedsheet for queen size beds',
      images: [],
      category: 'Bedsheets',
      inStock: true,
    },
    {
      id: 3,
      name: 'Classic Bedsheet Set - 210 TC - King Size',
      slug: 'classic-bedsheet-210tc-king',
      price: 3499,
      description: 'Comfortable 210 thread count cotton bedsheet set',
      images: [],
      category: 'Bedsheets',
      inStock: true,
    },
    {
      id: 4,
      name: 'Classic Bedsheet Set - 210 TC - Double',
      slug: 'classic-bedsheet-210tc-double',
      price: 2999,
      description: 'Everyday comfort with 210 TC cotton bedsheet',
      images: [],
      category: 'Bedsheets',
      inStock: true,
    },
    {
      id: 5,
      name: 'Glace Cotton Bedsheet - 140 GSM - King',
      slug: 'glace-cotton-140gsm-king',
      price: 2499,
      description: 'Lightweight and breathable glace cotton bedsheet',
      images: [],
      category: 'Bedsheets',
      inStock: true,
    },
    {
      id: 6,
      name: 'Glace Cotton Bedsheet - 120 GSM - Double',
      slug: 'glace-cotton-120gsm-double',
      price: 1999,
      description: 'Ultra-light glace cotton perfect for summers',
      images: [],
      category: 'Bedsheets',
      inStock: true,
    },
    {
      id: 7,
      name: 'Premium Duvet Cover - King Size',
      slug: 'premium-duvet-cover-king',
      price: 3999,
      description: 'Soft and luxurious duvet cover with zipper closure',
      images: [],
      category: 'Duvets',
      inStock: true,
    },
    {
      id: 8,
      name: 'Classic Duvet Cover - Double Size',
      slug: 'classic-duvet-cover-double',
      price: 2999,
      description: 'Comfortable duvet cover for everyday use',
      images: [],
      category: 'Duvets',
      inStock: true,
    },
    {
      id: 9,
      name: 'Bath Towel Set - Premium (Set of 4)',
      slug: 'bath-towel-premium-set-4',
      price: 2999,
      description: 'Highly absorbent premium cotton bath towels',
      images: [],
      category: 'Bath Linens',
      inStock: true,
    },
    {
      id: 10,
      name: 'Hand Towel Set - Classic (Set of 6)',
      slug: 'hand-towel-classic-set-6',
      price: 1499,
      description: 'Soft cotton hand towels for daily use',
      images: [],
      category: 'Bath Linens',
      inStock: true,
    },
    {
      id: 11,
      name: 'Hotel Collection Pillows (Set of 2)',
      slug: 'hotel-collection-pillows-set-2',
      price: 1999,
      description: 'Premium hotel-quality fiber-filled pillows',
      images: [],
      category: 'Pillows',
      inStock: true,
    },
    {
      id: 12,
      name: 'Pillow Covers - 300 TC (Set of 4)',
      slug: 'pillow-covers-300tc-set-4',
      price: 999,
      description: 'Premium cotton pillow covers with envelope closure',
      images: [],
      category: 'Pillows',
      inStock: true,
    },
  ];

  const categories = [
    { name: 'All Products', value: '' },
    { name: 'Bedsheets', value: 'bedsheets' },
    { name: 'Duvets', value: 'duvets' },
    { name: 'Bath Linens', value: 'bath-linens' },
    { name: 'Pillows', value: 'pillows' },
  ];

  const sortOptions = [
    { name: 'Newest First', value: 'newest' },
    { name: 'Price: Low to High', value: 'price-asc' },
    { name: 'Price: High to Low', value: 'price-desc' },
    { name: 'Name: A to Z', value: 'name-asc' },
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Update URL params
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'newest',
    });
    setSearchParams({});
  };

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="container-custom py-8">
          <h1 className="text-4xl font-display font-bold mb-2">Our Products</h1>
          <p className="text-neutral-600">
            Discover our complete range of premium linens
          </p>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear All
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category.value} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={category.value}
                        checked={filters.category === category.value}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="w-4 h-4 text-primary-600"
                      />
                      <span className="ml-2 text-sm">{category.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Price Range</h3>
                <div className="space-y-3">
                  <input
                    type="number"
                    placeholder="Min Price"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              {/* Sort By */}
              <div>
                <h3 className="font-medium mb-3">Sort By</h3>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" />
              </div>
            ) : products.length === 0 ? (
              <div className="card p-12 text-center">
                <p className="text-neutral-600 text-lg">No products found matching your filters.</p>
                <Button onClick={clearFilters} className="mt-4">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-6 text-sm text-neutral-600">
                  Showing {products.length} product{products.length !== 1 ? 's' : ''}
                </div>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.slug}`}
                      className="card card-hover group bg-white"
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
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded-lg">
                            {product.category}
                          </span>
                          {product.inStock ? (
                            <span className="text-xs text-green-600">In Stock</span>
                          ) : (
                            <span className="text-xs text-red-600">Out of Stock</span>
                          )}
                        </div>
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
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
                            View →
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
