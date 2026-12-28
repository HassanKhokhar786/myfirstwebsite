import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency';
import RatingStars from './RatingStars';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, category, image, rating } = product;

  return (
    <article className="product-card">
      <Link to={`/product/${id}`} className="product-image-wrap">
        <span className="category-badge">{formatCategoryLabel(category)}</span>
        <img src={image} alt={title} loading="lazy" />
      </Link>

      <div className="product-body">
        <Link to={`/product/${id}`} className="product-title" title={title}>
          {title}
        </Link>

        <RatingStars rate={rating?.rate} count={rating?.count} />

        <div className="product-footer">
          <span className="product-price">{formatCurrency(price)}</span>

          <div className="product-actions">
            <Link to={`/product/${id}`} className="btn btn-secondary btn-sm">
              Details
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => addToCart(product, 1)}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
