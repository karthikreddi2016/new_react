import { useCart } from '../hooks/useCart';

function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div style={{
      display: 'flex',
      gap: '20px',
      background: 'white',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '15px',
      alignItems: 'center'
    }}>
      <img 
        src={item.image} 
        alt={item.name}
        style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px'}}
      />
      
      <div style={{flex: 1}}>
        <h3>{item.name}</h3>
        <p style={{color: '#666'}}>${item.price}</p>
      </div>

      <div style={{display: 'flex', alignItems: 'center', gap:  '10px'}}>
        <button 
          className="btn" 
          onClick={() => updateQuantity(item.id, item. quantity - 1)}
          style={{padding: '5px 10px'}}
        >
          −
        </button>
        <span style={{fontSize: '18px', fontWeight: 'bold'}}>{item.quantity}</span>
        <button 
          className="btn" 
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          style={{padding: '5px 10px'}}
        >
          +
        </button>
      </div>

      <div style={{fontWeight: 'bold', fontSize: '18px', minWidth: '80px', textAlign: 'right'}}>
        ${(item.price * item.quantity).toFixed(2)}
      </div>

      <button 
        className="btn btn-danger"
        onClick={() => removeFromCart(item.id)}
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;