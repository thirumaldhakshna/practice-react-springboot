import { Link } from 'react-router-dom';

function Header({ cartCount }) {
  return (
    <header className="header">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1>TechStore</h1>
      </Link>
      <Link to="/cart" style={{ textDecoration: 'none' }}>
        <div className="cart-badge">
          🛒 Cart ({cartCount})
        </div>
      </Link>
    </header>
  );
}

export default Header;
