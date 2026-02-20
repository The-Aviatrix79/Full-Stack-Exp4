import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  selectFilteredProducts,
  selectProductFilter,
  selectProductSearchTerm,
  selectProductStatus,
  setFilter,
  setSearchTerm,
} from './features/products/productSlice';
import {
  addToCart,
  clearCart,
  removeFromCart,
  selectCartItems,
  selectCartTotal,
} from './features/cart/cartSlice';
import {
  login,
  logout,
  selectAuthUser,
  selectIsAuthenticated,
} from './features/auth/authSlice';

const categories = ['All', 'Electronics', 'Clothing', 'Books'];

function App() {
  const dispatch = useDispatch();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const products = useSelector(selectFilteredProducts);
  const status = useSelector(selectProductStatus);
  const category = useSelector(selectProductFilter);
  const searchTerm = useSelector(selectProductSearchTerm);
  const user = useSelector(selectAuthUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const handleLogin = () => {
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
    if (!trimmedUsername || !trimmedPassword) {
      return;
    }

    dispatch(login({ username: trimmedUsername, password: trimmedPassword }));
    setUsername('');
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <main className="wrapper login-wrapper">
        <section className="panel login-panel">
          <h1>🔐 Login</h1>
          <p>Please login to continue to the shopping dashboard.</p>
          <div className="controls">
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="👤 Enter username"
              aria-label="Username"
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  handleLogin();
                }
              }}
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="🔑 Enter password"
              aria-label="Password"
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  handleLogin();
                }
              }}
            />
            <button onClick={handleLogin}>🔓 Login</button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="wrapper">
      <h1>🛒 Redux Toolkit Shopping Cart — By 23BAI70414</h1>
      <section className="panel">
        <div className="auth-status">
          <p>✅ Logged in as {user.username}</p>
          <button onClick={() => dispatch(logout())}>🚪 Logout</button>
        </div>
      </section>

      <section className="panel">
        <h2>📦 Products</h2>
        <div className="controls">
          <select
            value={category}
            onChange={(event) => dispatch(setFilter(event.target.value))}
            aria-label="Filter products by category"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <input
            value={searchTerm}
            onChange={(event) => dispatch(setSearchTerm(event.target.value))}
            placeholder="🔎 Search products"
            aria-label="Search products"
          />
        </div>

        {status === 'loading' && <p>⏳ Loading products...</p>}
        {status === 'failed' && <p>⚠️ Failed to load products.</p>}

        <div className="product-list">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <img
                className="product-image"
                src={product.image}
                alt={product.name}
                loading="lazy"
              />
              <h3>{product.name}</h3>
              <p>🏷️ Category: {product.category}</p>
              <p>💲{product.price}</p>
              <button onClick={() => dispatch(addToCart(product))}>➕ Add to cart</button>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>🧺 Cart</h2>
        {cartItems.length === 0 ? (
          <p>🧾 Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li key={item.id}>
                  <span>
                    🛍️ {item.name} x {item.quantity}
                  </span>
                  <button onClick={() => dispatch(removeFromCart(item.id))}>🗑️ Remove</button>
                </li>
              ))}
            </ul>
            <p className="total">💳 Total: ${cartTotal.toFixed(2)}</p>
            <button className="clear" onClick={() => dispatch(clearCart())}>
              🧹 Clear cart
            </button>
          </>
        )}
      </section>
    </main>
  );
}

export default App;
