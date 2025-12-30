import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

function Checkout() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    address: '',
    city: '',
    zipCode: '',
    cardNumber: ''
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target. name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate order placement
    setOrderPlaced(true);
    
    // Clear cart after 2 seconds and redirect
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="container" style={{textAlign: 'center', paddingTop: '50px'}}>
        <h2>Your cart is empty! </h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="container" style={{textAlign: 'center', paddingTop: '50px'}}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '8px',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <h1 style={{color: '#28a745', marginBottom: '20px'}}>✓ Order Placed Successfully!</h1>
          <p style={{fontSize: '18px', color: '#666'}}>Thank you for your purchase, {user.name}!</p>
          <p style={{marginTop: '20px'}}>Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  const subtotal = parseFloat(getCartTotal());
  const shipping = 5.00;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="container">
      <h2>Checkout</h2>
      
      <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginTop: '20px'}}>
        {/* Checkout Form */}
        <div style={{background: 'white', padding: '30px', borderRadius:  '8px'}}>
          <h3>Shipping Information</h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold'}}>
                Full Name
              </label>
              <input
                type="text"
                value={user.name}
                disabled
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  backgroundColor: '#f5f5f5'
                }}
              />
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold'}}>
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main St"
                required
                style={{
                  width:  '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius:  '5px'
                }}
              />
            </div>

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px'}}>
              <div>
                <label style={{display:  'block', marginBottom: '5px', fontWeight: 'bold'}}>
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="New York"
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border:  '1px solid #ddd',
                    borderRadius: '5px'
                  }}
                />
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold'}}>
                  ZIP Code
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="10001"
                  required
                  style={{
                    width:  '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius:  '5px'
                  }}
                />
              </div>
            </div>

            <h3 style={{marginTop: '30px', marginBottom: '15px'}}>Payment Information</h3>

            <div style={{marginBottom:  '20px'}}>
              <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold'}}>
                Card Number
              </label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                required
                style={{
                  width: '100%',
                  padding:  '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px'
                }}
              />
            </div>

            <button 
              type="submit"
              className="btn btn-primary"
              style={{width: '100%', padding: '15px', fontSize: '16px'}}
            >
              Place Order
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '8px',
            position: 'sticky',
            top: '20px'
          }}>
            <h3>Order Summary</h3>
            
            <div style={{margin: '20px 0'}}>
              {cartItems.map(item => (
                <div key={item. id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                  fontSize: '14px'
                }}>
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <hr />

            <div style={{marginTop: '15px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                <span>Subtotal: </span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom:  '10px'}}>
                <span>Shipping:</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                <span>Tax: </span>
                <span>${tax.toFixed(2)}</span>
              </div>
              
              <hr style={{margin: '15px 0'}} />
              
              <div style={{display:  'flex', justifyContent:  'space-between', fontSize: '20px', fontWeight: 'bold'}}>
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;