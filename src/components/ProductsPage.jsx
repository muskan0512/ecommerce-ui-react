import { categories, formatPrice } from './productCatalog.js'

function PlusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function ProductCard({ product, quantity, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-badge">{product.badge}</span>
        {product.oldPrice && (
          <span className="product-discount">
            {Math.round((1 - product.price / product.oldPrice) * 100)}% off
          </span>
        )}
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <span className="product-rating"><span aria-hidden="true">★</span> {product.rating}</span>
        </div>
        <h2>{product.name}</h2>
        <p className="product-detail">{product.detail}</p>
        <div className="product-buy-row">
          <div className="product-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <button
            className={quantity > 0 ? 'add-button added' : 'add-button'}
            type="button"
            disabled={quantity > 0}
            onClick={() => onAdd(product.id)}
            aria-label={quantity > 0 ? `${product.name}, ${quantity} in cart` : `Add ${product.name} to cart`}
          >
            {quantity > 0 ? (
              <>
                <span aria-hidden="true">✓</span> In cart · {quantity}
              </>
            ) : (
              <>
                <PlusIcon /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

function ProductsPage({
  products,
  cart,
  onAdd,
  selectedCategory,
  onSelectCategory,
  search,
  onClearSearch,
}) {
  const visibleProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const query = search.trim().toLowerCase()
    const matchesSearch = !query
      || `${product.name} ${product.detail} ${product.category}`.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  function scrollToProducts() {
    onSelectCategory('All')
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className="category-nav" aria-label="Product categories">
        <div className="category-nav-inner">
          {categories.map((category) => (
            <button
              className={selectedCategory === category ? 'category-chip selected' : 'category-chip'}
              type="button"
              key={category}
              aria-pressed={selectedCategory === category}
              onClick={() => onSelectCategory(category)}
            >
              {category === 'All' && <span aria-hidden="true">✦</span>}
              {category}
            </button>
          ))}
          <span className="category-note"><span /> Thoughtfully picked for you</span>
        </div>
      </nav>

      <main className="shop-main">
        <section className="shop-hero">
          <div className="shop-hero-copy">
            <span className="hero-eyebrow"><span /> GOOD MORNING, GOOD SHOPPING</span>
            <h1>The good stuff,<br />just around the <em>corner.</em></h1>
            <p>Fresh finds and everyday favorites, picked with a little extra care.</p>
            <button className="hero-shop-link" type="button" onClick={scrollToProducts}>
              Shop the collection <span aria-hidden="true">↓</span>
            </button>
          </div>
          <div className="shop-hero-art" aria-hidden="true">
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
            <img src={products[0].image} alt="" />
            <span className="hero-art-note">Picked fresh<br />for your table</span>
          </div>
          <div className="hero-perk"><span aria-hidden="true">✳</span> Free delivery on orders over ₹499</div>
        </section>

        <section className="product-section" id="products">
          <div className="section-heading">
            <div>
              <p className="store-eyebrow">A LITTLE MARKET MAGIC</p>
              <h2>Find your everyday favorites</h2>
              <p className="section-description">The lovely little things that make a day.</p>
            </div>
            <span className="results-count">{visibleProducts.length} products</span>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={cart[product.id] || 0}
                  onAdd={onAdd}
                />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <span aria-hidden="true">⌕</span>
              <h3>No products found</h3>
              <p>Try a different search or choose another category.</p>
              <button
                type="button"
                onClick={() => {
                  onClearSearch()
                  onSelectCategory('All')
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  )
}

export default ProductsPage
