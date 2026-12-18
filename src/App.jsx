import { useState } from 'react'
import './App.css'
import CartPage from './components/CartPage.jsx'
import ProductsPage from './components/ProductsPage.jsx'
import { products } from './components/productCatalog.js'

function BrandMark({ onClick }) {
  return (
    <button className="brand" type="button" onClick={onClick} aria-label="MeraMarket home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M7.5 13.5h17l-1.3 13h-14l-1.7-13Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 14V9a4 4 0 0 1 8 0v5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13 20c1.7 1.8 4.3 1.8 6 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span>Mera<span className="brand-market">Market</span></span>
    </button>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L21 8H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="20" r="1.2" fill="currentColor" />
      <circle cx="18" cy="20" r="1.2" fill="currentColor" />
    </svg>
  )
}

function StoreNavbar({ cartCount, onOpenCart, onOpenShop, onOpenAccount, search, onSearch }) {
  return (
    <header className="store-header">
      <div className="store-header-inner">
        <BrandMark onClick={onOpenShop} />
        <label className="store-search">
          <SearchIcon />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search fresh finds, pantry staples..."
            aria-label="Search products"
          />
          <kbd>⌘ K</kbd>
        </label>
        <div className="store-actions">
          <button className="account-link" type="button" onClick={onOpenAccount}>
            <UserIcon />
            <span>Sign in</span>
          </button>
          <button
            className="cart-nav"
            type="button"
            onClick={onOpenCart}
            aria-label={`Cart, ${cartCount} items`}
          >
            <CartIcon />
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4" width="15" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="m3.5 5.5 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3.5" y="8.5" width="13" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 8.5V6a3.5 3.5 0 1 1 7 0v2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 12v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="6.25" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 17a6 6 0 0 1 12 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function App() {
  const [page, setPage] = useState('shop')
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cart, setCart] = useState({})
  const isSignUp = mode === 'signup'
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const cartItems = products
    .filter((product) => cart[product.id])
    .map((product) => ({ product, quantity: cart[product.id] }))

  function addToCart(productId) {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] || 0) + 1,
    }))
  }

  function changeQuantity(productId, amount) {
    setCart((current) => {
      const quantity = current[productId] || 0
      if (quantity <= 1 && amount < 0) return current
      return { ...current, [productId]: quantity + amount }
    })
  }

  function removeFromCart(productId) {
    setCart((current) => {
      const nextCart = { ...current }
      delete nextCart[productId]
      return nextCart
    })
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    setMessage(
      isSignUp
        ? `Thanks, ${formData.get('name')}! Connect an authentication service to finish creating your account.`
        : `Demo form submitted for ${email}. Connect an authentication service to enable sign-in.`,
    )
  }

  if (page === 'shop') {
    return (
      <div className="store-app">
        <StoreNavbar
          cartCount={cartCount}
          onOpenCart={() => setPage('cart')}
          onOpenShop={() => setPage('shop')}
          onOpenAccount={() => setPage('auth')}
          search={search}
          onSearch={setSearch}
        />
        <ProductsPage
          products={products}
          cart={cart}
          onAdd={addToCart}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          search={search}
          onClearSearch={() => setSearch('')}
        />
        <footer className="store-footer">
          <BrandMark onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          <span>Good things for your everyday.</span>
          <span>© {new Date().getFullYear()} MeraMarket</span>
        </footer>
      </div>
    )
  }

  if (page === 'cart') {
    return (
      <div className="store-app">
        <StoreNavbar
          cartCount={cartCount}
          onOpenCart={() => setPage('cart')}
          onOpenShop={() => setPage('shop')}
          onOpenAccount={() => setPage('auth')}
          search={search}
          onSearch={setSearch}
        />
        <CartPage
          items={cartItems}
          onOpenShop={() => setPage('shop')}
          onIncrement={(productId) => changeQuantity(productId, 1)}
          onDecrement={(productId) => changeQuantity(productId, -1)}
          onRemove={removeFromCart}
        />
        <footer className="store-footer">
          <BrandMark onClick={() => setPage('shop')} />
          <span>Good things for your everyday.</span>
          <span>© {new Date().getFullYear()} MeraMarket</span>
        </footer>
      </div>
    )
  }

  return (
    <main className="auth-page">
      <section className="auth-panel" aria-label="Account access">
        <header className="topbar">
          <BrandMark onClick={() => setPage('shop')} />
          <a className="help-link" href="mailto:hello@meramarket.com">
            Need help? <span>Contact us</span>
          </a>
        </header>

        <div className="form-wrap">
          <div className="mobile-mark">
            <span className="mobile-spark" aria-hidden="true">✳</span>
            <span>Good things, delivered.</span>
          </div>
          <p className="eyebrow">{isSignUp ? 'A little more joy in every day' : 'Your everyday, made easier'}</p>
          <h1>{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
          <p className="form-intro">
            {isSignUp
              ? 'Join MeraMarket for fresh finds and little everyday wins.'
              : 'Sign in to pick up right where you left off.'}
          </p>

          <div className="auth-tabs" role="tablist" aria-label="Choose account action">
            <button
              id="login-tab"
              type="button"
              role="tab"
              aria-selected={!isSignUp}
              aria-controls="auth-form"
              className={!isSignUp ? 'auth-tab active' : 'auth-tab'}
              onClick={() => changeMode('login')}
            >
              Sign in
            </button>
            <button
              id="signup-tab"
              type="button"
              role="tab"
              aria-selected={isSignUp}
              aria-controls="auth-form"
              className={isSignUp ? 'auth-tab active' : 'auth-tab'}
              onClick={() => changeMode('signup')}
            >
              Create account
            </button>
          </div>

          <form
            id="auth-form"
            className="auth-form"
            role="tabpanel"
            aria-labelledby={isSignUp ? 'signup-tab' : 'login-tab'}
            onSubmit={handleSubmit}
          >
            {isSignUp && (
              <label className="field">
                <span className="field-label">Your name</span>
                <span className="input-shell">
                  <UserIcon />
                  <input autoComplete="name" name="name" placeholder="e.g. Maya Sharma" required />
                </span>
              </label>
            )}

            <label className="field">
              <span className="field-label">Email address</span>
              <span className="input-shell">
                <MailIcon />
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </span>
            </label>

            <label className="field">
              <span className="field-label">Password</span>
              <span className="input-shell">
                <LockIcon />
                <input
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  minLength={8}
                  name="password"
                  placeholder={isSignUp ? 'At least 8 characters' : 'Enter your password'}
                  type={showPassword ? 'text' : 'password'}
                  required
                />
                <button
                  className="visibility-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </span>
            </label>

            {!isSignUp && (
              <div className="form-options">
                <label className="remember-option">
                  <input type="checkbox" name="remember" />
                  <span>Keep me signed in</span>
                </label>
                <button className="text-button" type="button" onClick={() => setMessage('Password reset support is coming soon. Please contact us for help.')}>
                  Forgot password?
                </button>
              </div>
            )}

            {isSignUp && (
              <label className="remember-option terms-option">
                <input type="checkbox" name="terms" required />
                <span>I agree to the Terms of Service and Privacy Policy.</span>
              </label>
            )}

            <button className="submit-button" type="submit">
              {isSignUp ? 'Create my account' : 'Sign in'}
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {message && <p className="form-message" role="status">{message}</p>}
          </form>

          <p className="switch-mode">
            {isSignUp ? 'Already have an account?' : 'New to MeraMarket?'}{' '}
            <button type="button" onClick={() => changeMode(isSignUp ? 'login' : 'signup')}>
              {isSignUp ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>

        <footer className="panel-footer">
          <span>© {new Date().getFullYear()} MeraMarket</span>
          <span className="footer-note"><span className="footer-dot" /> Here for your everyday</span>
        </footer>
      </section>

      <aside className="story-panel" aria-label="MeraMarket shopping">
        <div className="story-image" />
        <div className="story-overlay" />
        <div className="story-topline">
          <span className="story-badge"><span aria-hidden="true">✦</span> YOUR NEIGHBORHOOD, ONLINE</span>
          <span className="story-delivery"><span aria-hidden="true">↗</span> Fresh to your door</span>
        </div>
        <div className="story-copy">
          <div className="story-kicker"><span /> LITTLE THINGS. BIG JOY.</div>
          <p className="story-heading">Your kind of<br />everyday <em>good.</em></p>
          <p className="story-description">
            Fresh picks, home favorites, and all the things that make a day feel a little brighter.
          </p>
          <div className="story-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>AS</span><span>MK</span><span>RP</span><span>+</span>
            </div>
            <div>
              <div className="star-row" aria-label="Rated 4.9 out of 5">★★★★★</div>
              <p>Loved by your local community</p>
            </div>
          </div>
        </div>
        <div className="story-bottom">
          <span>MADE FOR THE WAY YOU LIVE</span>
          <span>01 — 03</span>
        </div>
      </aside>
    </main>
  )
}

export default App
