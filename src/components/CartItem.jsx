import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../store/CartSlice';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => total + (item.cost * item.quantity), 0);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    onContinueShopping();
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Calculate total cost based on quantity for an individual item
  const calculateTotalCost = (item) => {
    return item.cost * item.quantity;
  };

  const handleCheckoutShopping = (e) => {
    alert('Functionality Coming Soon');
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Shopping Cart</h2>
      <div className="cart-total">Total Amount: ${calculateTotalAmount()}</div>
      
      {cart.length === 0 ? (
        <div className="empty-cart-message">
          <ShoppingBag className="empty-cart-icon" />
          <p>Your cart is empty.</p>
          <button className="continue-shopping-btn" onClick={(e) => handleContinueShopping(e)}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-items-list">
          {cart.map(item => (
            <div className="cart-item" key={item.name}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-cost">Unit Price: ${item.cost}</div>
                <div className="cart-item-quantity">
                  <button className="quantity-btn" onClick={() => handleDecrement(item)}><Minus size={16} /></button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button className="quantity-btn" onClick={() => handleIncrement(item)}><Plus size={16} /></button>
                </div>
                <div className="cart-item-total">Subtotal: ${calculateTotalCost(item)}</div>
                <button className="cart-item-delete" onClick={() => handleRemove(item)}>
                  <Trash2 size={20} /> Remove
                </button>
              </div>
            </div>
          ))}
          <div className="cart-actions">
            <button className="continue-shopping-btn" onClick={(e) => handleContinueShopping(e)}>
              Continue Shopping
            </button>
            <button className="checkout-btn" onClick={(e) => handleCheckoutShopping(e)}>
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItem;
