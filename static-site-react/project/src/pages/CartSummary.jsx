import { useNavigate } from 'react-router-dom';

function CartSummary({ cart }) {
  const navigate = useNavigate();
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const goBack = () => {
    navigate('/');
  };

  return (
    <div className="summary-view">
      <div className="summary-card">
        <h2 className="section-title">Order Summary</h2>
        
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <button className="back-btn" onClick={goBack}>Browse Products</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, index) => (
                <div key={index} className="cart-item">
                  <img src={item.image} alt={item.title} className="cart-item-image" />
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <span className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="summary-total">
              <span>Total Amount</span>
              <span className="total-price">₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
            
            <div className="summary-actions">
              <button className="back-btn" onClick={goBack}>Continue Shopping</button>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartSummary;
