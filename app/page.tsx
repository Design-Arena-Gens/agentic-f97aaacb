'use client'

import { useState } from 'react'

interface Product {
  id: number
  name: string
  category: string
  price: number
  emoji: string
}

interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  { id: 1, name: 'Classic White Tee', category: 'T-Shirts', price: 29.99, emoji: '👕' },
  { id: 2, name: 'Denim Jacket', category: 'Jackets', price: 89.99, emoji: '🧥' },
  { id: 3, name: 'Black Jeans', category: 'Jeans', price: 69.99, emoji: '👖' },
  { id: 4, name: 'Summer Dress', category: 'Dresses', price: 79.99, emoji: '👗' },
  { id: 5, name: 'Leather Boots', category: 'Shoes', price: 129.99, emoji: '👢' },
  { id: 6, name: 'Sneakers', category: 'Shoes', price: 99.99, emoji: '👟' },
  { id: 7, name: 'Wool Sweater', category: 'Sweaters', price: 59.99, emoji: '🧶' },
  { id: 8, name: 'Baseball Cap', category: 'Accessories', price: 24.99, emoji: '🧢' },
]

const categories = [
  { name: "Men's Clothing", emoji: '👔' },
  { name: "Women's Clothing", emoji: '👗' },
  { name: 'Shoes', emoji: '👟' },
  { name: 'Accessories', emoji: '👜' },
]

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const updateQuantity = (id: number, delta: number) => {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  return (
    <>
      <header className="header">
        <div className="container">
          <nav className="nav">
            <div className="logo">StyleHub</div>
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#shop">Shop</a></li>
              <li><a href="#categories">Categories</a></li>
              <li><a href="#about">About</a></li>
            </ul>
            <div className="nav-icons">
              <button className="icon-btn">🔍</button>
              <button className="icon-btn">❤️</button>
              <button className="icon-btn" onClick={() => setIsCartOpen(true)}>
                🛒
                {getTotalItems() > 0 && (
                  <span className="cart-count">{getTotalItems()}</span>
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container">
            <h1>Discover Your Style</h1>
            <p>Explore our latest collection of premium clothing</p>
            <button className="btn-primary">Shop Now</button>
          </div>
        </section>

        <section className="categories" id="categories">
          <div className="container">
            <h2 className="section-title">Shop by Category</h2>
            <div className="category-grid">
              {categories.map((category, index) => (
                <div key={index} className="category-card">
                  <div className="category-image">{category.emoji}</div>
                  <h3>{category.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="products" id="shop">
          <div className="container">
            <h2 className="section-title">Featured Products</h2>
            <div className="product-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">{product.emoji}</div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    <div className="product-footer">
                      <span className="product-price">${product.price}</span>
                      <button
                        className="btn-add-cart"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About StyleHub</h3>
              <p>Your destination for premium fashion and timeless style.</p>
            </div>
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#shop">Shop</a></li>
                <li><a href="#categories">Categories</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Customer Service</h3>
              <ul className="footer-links">
                <li><a href="#shipping">Shipping Info</a></li>
                <li><a href="#returns">Returns</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#support">Support</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <ul className="footer-links">
                <li><a href="#instagram">Instagram</a></li>
                <li><a href="#facebook">Facebook</a></li>
                <li><a href="#twitter">Twitter</a></li>
                <li><a href="#pinterest">Pinterest</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 StyleHub. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <div
        className={`cart-overlay ${isCartOpen ? 'open' : ''}`}
        onClick={() => setIsCartOpen(false)}
      />

      <aside className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="btn-close" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">{item.emoji}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">${item.price}</div>
                    <div className="cart-item-quantity">
                      <button
                        className="btn-qty"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="btn-qty"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="btn-remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <button className="btn-checkout">Checkout</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
