import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency';
import RatingStars from '../components/RatingStars';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQuantity(1);

    const controller = new AbortController();

    async function fetchProductDetails() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Product could not be loaded (status ${response.status}).`);
        }

        const rawText = await response.text();
        if (!rawText) {
          throw new Error('This product could not be found.');
        }

        const data = JSON.parse(rawText);
        setProduct(data);

        // Fetch related items from the same category
        try {
          const allResponse = await fetch('https://fakestoreapi.com/products', {
            signal: controller.signal
          });
          if (allResponse.ok) {
            const allProducts = await allResponse.json();
            const related = allProducts
              .filter((item) => item.category === data.category && item.id !== data.id)
              .slice(0, 4);
            setRelatedProducts(related);
          }
        } catch {
          // Non-critical related products fetch can fail silently
          setRelatedProducts([]);
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Unable to load product details.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProductDetails();

    return () => controller.abort();
  }, [id, reloadKey]);

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <Loader message="Loading product details..." />
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="page-section">
        <div className="container">
          <ErrorMessage
            title="Product Unavailable"
            message={error || 'The requested product does not exist.'}
            onRetry={() => setReloadKey((prev) => prev + 1)}
          />
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <Link to="/" className="btn btn-secondary">
              ← Back to Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const { title, price, description, category, image, rating } = product;

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <section className="page-section">
      <div className="container">
        <Link to="/" className="breadcrumb">
          ← Back to Products
        </Link>

        <article className="details-card">
          <div className="details-image-box">
            <img src={image} alt={title} />
          </div>

          <div className="details-info">
            <span className="details-category">{formatCategoryLabel(category)}</span>
            <h1>{title}</h1>

            <RatingStars rate={rating?.rate} count={rating?.count} />

            <div className="details-price">{formatCurrency(price)}</div>

            <p className="details-description">{description}</p>

            <div className="details-perks">
              <div className="perk-item">
                <strong>Fast Delivery</strong>
                2–4 business days
              </div>
              <div className="perk-item">
                <strong>Free Shipping</strong>
                On orders over $100
              </div>
              <div className="perk-item">
                <strong>Easy Returns</strong>
                30-day guarantee
              </div>
            </div>

            <div className="details-purchase">
              <div className="qty-control" aria-label="Select quantity">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => addToCart(product, quantity)}
              >
                Add to Cart · {formatCurrency(price * quantity)}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>
          </div>
        </article>

        {relatedProducts.length > 0 && (
          <section className="related-section">
            <h2>Related Products</h2>
            <div className="product-grid">
              {relatedProducts.map((relatedItem) => (
                <ProductCard key={relatedItem.id} product={relatedItem} />
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

export default ProductDetails;
