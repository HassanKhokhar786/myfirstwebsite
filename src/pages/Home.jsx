import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SearchFilterBar from '../components/SearchFilterBar';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const PRODUCTS_API_URL = 'https://fakestoreapi.com/products';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // Controlled filter & search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [priceLimit, setPriceLimit] = useState(1000);
  const [maxPrice, setMaxPrice] = useState(1000);

  // Fetch products from public Fake Store API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(PRODUCTS_API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`API returned status ${response.status}`);
        }

        const data = await response.json();
        setProducts(data);

        const highestPrice = Math.max(...data.map((item) => item.price), 100);
        const computedLimit = Math.ceil(highestPrice / 10) * 10;
        setPriceLimit(computedLimit);
        setMaxPrice(computedLimit);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(
          err.message || 'Unable to fetch products from the API. Check your internet connection.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [reloadKey]);

  // Unique categories extracted with map(), Set, and spread operator
  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  // Filtered and sorted products list
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const { title, description, category, price } = product;
      const matchesSearch =
        !query ||
        title.toLowerCase().includes(query) ||
        description.toLowerCase().includes(query) ||
        category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'all' || category === selectedCategory;

      const matchesPrice = price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Spread operator clones array before sorting
    const sorted = [...filtered];

    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    } else if (sortBy === 'title-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [products, searchQuery, selectedCategory, sortBy, maxPrice]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    sortBy !== 'default' ||
    maxPrice < priceLimit;

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
    setMaxPrice(priceLimit);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-tag">Assignment No. 3 · React Storefront</span>
            <h1>Discover Everyday Essentials at Great Prices</h1>
            <p>
              Browse live product data, search and filter by category or budget, inspect
              detailed specs, and manage your shopping cart seamlessly across pages.
            </p>
            <div className="hero-actions">
              <a href="#catalog" className="btn btn-primary">
                Explore Catalog
              </a>
              <Link to="/cart" className="btn btn-secondary">
                View Shopping Cart
              </Link>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <strong>{products.length || '20+'}</strong>
              <span>Live API Products</span>
            </div>
            <div className="stat-card">
              <strong>{categories.length || '4'}</strong>
              <span>Curated Categories</span>
            </div>
            <div className="stat-card">
              <strong>Free</strong>
              <span>Shipping over $100</span>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="page-section">
        <div className="container">
          {loading && <Loader message="Fetching live products from Fake Store API..." />}

          {!loading && error && (
            <ErrorMessage
              title="Failed to Load Products"
              message={error}
              onRetry={() => setReloadKey((prev) => prev + 1)}
            />
          )}

          {!loading && !error && (
            <>
              <SearchFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                maxPrice={maxPrice}
                priceLimit={priceLimit}
                onMaxPriceChange={setMaxPrice}
                categories={categories}
                onResetFilters={handleResetFilters}
                hasActiveFilters={hasActiveFilters}
              />

              <div className="results-header">
                <h2>Product Catalog</h2>
                <span className="results-count">
                  Showing {filteredProducts.length} of {products.length} products
                </span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="state-box">
                  <div className="state-icon info">?</div>
                  <h3>No matching products found</h3>
                  <p>
                    Try adjusting your search keywords, category, or maximum price filter.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleResetFilters}
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
