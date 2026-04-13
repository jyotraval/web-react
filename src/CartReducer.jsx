import { useMemo, useReducer } from 'react'
import './CartReducer.css'

const PRODUCTS = [
  { id: 1, name: 'Notebook', category: 'Stationery', price: 8.99 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 24.5 },
  { id: 3, name: 'Water Bottle', category: 'Lifestyle', price: 14.25 },
  { id: 4, name: 'Desk Lamp', category: 'Home Office', price: 31.0 },
  { id: 5, name: 'Backpack', category: 'Accessories', price: 39.75 },
  { id: 6, name: 'Bluetooth Speaker', category: 'Electronics', price: 45.99 },
]

const initialState = {
  cart: [],
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const item = action.payload
      const existing = state.cart.find((cartItem) => cartItem.id === item.id)
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((cartItem) =>
            cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
          ),
        }
      }
      return {
        ...state,
        cart: [...state.cart, { ...item, quantity: 1 }],
      }
    }
    case 'DECREASE_QUANTITY': {
      const itemId = action.payload
      return {
        ...state,
        cart: state.cart
          .map((cartItem) =>
            cartItem.id === itemId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem,
          )
          .filter((cartItem) => cartItem.quantity > 0),
      }
    }
    case 'REMOVE_FROM_CART': {
      const itemId = action.payload
      return {
        ...state,
        cart: state.cart.filter((cartItem) => cartItem.id !== itemId),
      }
    }
    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
      }
    default:
      return state
  }
}

function CartReducer() {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  const { totalItems, subtotal } = useMemo(() => {
    const items = state.cart.reduce((sum, item) => sum + item.quantity, 0)
    const amount = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    return { totalItems: items, subtotal: amount }
  }, [state.cart])

  return (
    <main className="shop-page">
      <header className="shop-header">
        <h1>My E-Shop</h1>
      </header>
      <section className="shop-layout">
        <div className="products-panel">
          <div className="products-panel-header">
            <h2>Products</h2>
          </div>
          <div className="product-grid">
            {PRODUCTS.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="card-top">
                  <span className="badge">{product.category}</span>
                </div>
                <div className="card-body">
                  <h3>{product.name}</h3>
                  <p className="price">${product.price.toFixed(2)}</p>
                </div>
                <button className="add-btn" type="button" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}>
                  Add to Cart
                </button>
              </article>
            ))}
          </div>
        </div>
        
        <aside className="cart-panel">
          <div className="cart-header">
            <h2>Your Cart <span className="cart-badge">{totalItems}</span></h2>
            <button
              type="button"
              className="clear-btn"
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
              disabled={state.cart.length === 0}
            >
              Empty Cart
            </button>
          </div>
          
          <div className="cart-meta-group">
            <p className="cart-meta">Total items: <span>{totalItems}</span></p>
            <p className="cart-meta">Subtotal: <span>${subtotal.toFixed(2)}</span></p>
          </div>

          {state.cart.length === 0 ? (
            <div className="empty-message">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <p>Your cart is empty.<br/>Add products to see them here.</p>
            </div>
          ) : (
            <ul className="cart-list">
              {state.cart.map((item) => (
                <li className="cart-item" key={item.id}>
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p className="cart-item-price">
                      ${item.price.toFixed(2)} <span className="multiplier">x</span> {item.quantity} = <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    </p>
                  </div>
                  <div className="cart-actions">
                    <div className="quantity-controls">
                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'DECREASE_QUANTITY', payload: item.id })}
                      >
                        -
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </section>
    </main>
  )
}

export default CartReducer
