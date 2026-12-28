import { Link } from 'react-router-dom';
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency';

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const { id, title, price, image, category, quantity } = item;

  return (
    <div className="cart-item">
      <Link to={`/product/${id}`} className="cart-item-img">
        <img src={image} alt={title} />
      </Link>

      <div className="cart-item-info">
        <Link to={`/product/${id}`}>
          <h3>{title}</h3>
        </Link>
        <p className="cart-item-meta">
          {formatCategoryLabel(category)} · {formatCurrency(price)} each
        </p>

        <div className="cart-item-controls">
          <div className="qty-control" aria-label={`Quantity for ${title}`}>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onUpdateQuantity(id, quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="qty-value">{quantity}</span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onUpdateQuantity(id, quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onRemove(id)}
          >
            Remove
          </button>
        </div>
      </div>

      <div className="cart-item-subtotal">
        <span>Item total</span>
        <strong>{formatCurrency(price * quantity)}</strong>
      </div>
    </div>
  );
}

export default CartItem;
