import { useState } from 'react'
import { formatPrice } from './productCatalog.js'

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L21 8H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="20" r="1.2" fill="currentColor" />
      <circle cx="18" cy="20" r="1.2" fill="currentColor" />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function CartPage({ items, onOpenShop, onIncrement, onDecrement, onRemove }) {
  const [checkoutMessage, setCheckoutMessage] = useState('')
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const delivery = subtotal >= 499 ? 0 : 39

  if (items.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-page-heading">
          <div>
            <p className="store-eyebrow">YOUR BAG</p>
            <h1>Your cart</h1>
          </div>
          <button className="continue-shopping" type="button" onClick={onOpenShop}>← Continue shopping</button>
        </div>
        <section className="empty-cart">
          <div className="empty-cart-icon"><CartIcon /></div>
          <h2>Your cart is taking a little break</h2>
          <p>Find something lovely for your everyday.</p>
          <button className="checkout-button" type="button" onClick={onOpenShop}>Explore products</button>
        </section>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <div className="cart-page-heading">
        <div>
          <p className="store-eyebrow">YOUR BAG</p>
          <h1>Your cart <span>({items.reduce((sum, item) => sum + item.quantity, 0)} items)</span></h1>
        </div>
        <button className="continue-shopping" type="button" onClick={onOpenShop}>← Continue shopping</button>
      </div>
      <div className="cart-layout">
        <section className="cart-list" aria-label="Cart items">
          {items.map(({ product, quantity }) => (
            <article className="cart-item" key={product.id}>
              <img src={product.image} alt="" />
              <div className="cart-item-details">
                <span className="cart-item-category">{product.category}</span>
                <h2>{product.name}</h2>
                <p>{product.detail}</p>
                <button className="remove-item" type="button" onClick={() => onRemove(product.id)}>
                  Remove
                </button>
              </div>
              <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                <button type="button" onClick={() => onDecrement(product.id)} aria-label={`Decrease ${product.name} quantity`}>
                  <MinusIcon />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button type="button" onClick={() => onIncrement(product.id)} aria-label={`Increase ${product.name} quantity`}>
                  <PlusIcon />
                </button>
              </div>
              <strong className="cart-item-price">{formatPrice(product.price * quantity)}</strong>
            </article>
          ))}
        </section>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="summary-line"><span>Delivery</span><span>{delivery === 0 ? 'Free' : formatPrice(delivery)}</span></div>
          {delivery > 0 && <p className="delivery-hint">Add {formatPrice(499 - subtotal)} more for free delivery.</p>}
          <div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal + delivery)}</strong></div>
          <button className="checkout-button" type="button" onClick={() => setCheckoutMessage('Checkout is ready to connect to your payment provider.')}>
            Continue to checkout <span aria-hidden="true">→</span>
          </button>
          {checkoutMessage && <p className="checkout-message" role="status">{checkoutMessage}</p>}
          <p className="secure-checkout">Fresh finds, delivered with care.</p>
        </aside>
      </div>
    </main>
  )
}

export default CartPage
