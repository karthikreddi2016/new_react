import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../hooks/useCart';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  
  const product = products. find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container">
        <h2>Product not found! </h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container">
      <button className="btn" onClick={() => navigate(-1)} style={{marginBottom: '20px'}}>
        ← Back
      </button>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
        background: 'white',
        padding: '30px',
        borderRadius: '8px'
      }}>
        <div>
          <img 
            src={product.image} 
            alt={product.name}
            style={{width: '100%', borderRadius: '8px'}}
          />
        </div>
        
        <div>
          <h1>{product. name}</h1>
          <p style={{color: '#666', margin: '20px 0'}}>{product.description}</p>
          <p style={{fontSize: '14px', color: '#888'}}>Category: {product.category}</p>
          <h2 style={{color: '#007bff', margin: '20px 0'}}>${product.price}</h2>
          
          <button 
            className="btn btn-primary" 
            style={{padding: '15px 40px', fontSize: '16px'}}
            onClick={handleAddToCart}
          >
            {added ? '✓ Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;