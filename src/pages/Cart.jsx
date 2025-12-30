import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';

function Cart() {
  const { cartItems, clearCart, getCartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{textAlign: 'center', paddingTop: '50px'}}>
        <h2>Your cart is empty 🛒</h2>
        <p style={{margin: '20px 0', color: '#666'}}>Add some products to get started!</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
        <h2>Your Shopping Cart ({cartItems.length} items)</h2>
        <button className="btn btn-danger" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px'}}>
        <div>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          height: 'fit-content',
          position: 'sticky',
          top: '20px'
        }}>
          <h3>Order Summary</h3>
          <div style={{margin: '20px 0', paddingTop: '20px', borderTop: '1px solid #eee'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
              <span>Subtotal: </span>
              <span>${getCartTotal()}</span>
            </div>
            <div style={{display:  'flex', justifyContent:  'space-between', marginBottom: '10px'}}>
              <span>Shipping:</span>
              <span>$5.00</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
              <span>Tax: </span>
              <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
            </div>
            <hr />
            <div style={{display:  'flex', justifyContent:  'space-between', fontSize: '20px', fontWeight: 'bold', marginTop: '10px'}}>
              <span>Total:</span>
              <span>${(parseFloat(getCartTotal()) + 5 + parseFloat(getCartTotal()) * 0.1).toFixed(2)}</span>
            </div>
          </div>
          <button 
            className="btn btn-primary" 
            style={{width: '100%', padding: '15px'}}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
          <button 
            className="btn" 
            style={{width: '100%', marginTop: '10px', padding: '15px'}}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;