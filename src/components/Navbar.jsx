import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

function Navbar() {
  const { getCartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="navbar">
      <div className="container">
        <Link to="/" style={{textDecoration: 'none'}}>
          <h1>🛍️ ShopEasy</h1>
        </Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/cart">
            Cart <span className="cart-count">{getCartCount()}</span>
          </Link>
          
          {isAuthenticated ? (
            <>
              <span style={{color: '#007bff'}}>👋 {user.name}</span>
              <button 
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border:  'none',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
      </div>
    </div>
  );
}

export default Navbar;