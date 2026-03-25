import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/CartSlice';
import { ShoppingCart, Leaf, Home } from 'lucide-react';
import CartItem from './CartItem';
import './ProductList.css';

const plantsArray = [
  {
    category: 'Air Purifying',
    plants: [
      { name: 'Snake Plant', image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg', cost: 15, description: 'Low maintenance, air purifier.' },
      { name: 'Spider Plant', image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg', cost: 12, description: 'Easy to grow, great for indoors.' },
      { name: 'Peace Lily', image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4269365_1280.jpg', cost: 18, description: 'Elegant white blooms.' },
      { name: 'Boston Fern', image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/fern-5114414_1280.jpg', cost: 22, description: 'Lush green fronds.' },
      { name: 'Aloe Vera', image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/aloe-vera-3283100_1280.jpg', cost: 10, description: 'Succulent with healing properties.' },
      { name: 'Rubber Plant', image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/ficus-elastica-4850729_1280.jpg', cost: 25, description: 'Large, waxy leaves.' }
    ]
  },
  {
    category: 'Low Light',
    plants: [
      { name: 'ZZ Plant', image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=1964&auto=format&fit=crop', cost: 20, description: 'Thrives in low light.' },
      { name: 'Pothos', image: 'https://cdn.pixabay.com/photo/2018/11/15/10/32/pothos-3816940_1280.jpg', cost: 14, description: 'Trailing elegant vines.' },
      { name: 'Cast Iron Plant', image: 'https://images.unsplash.com/photo-1637967886160-fd7893769ecf?q=80&w=1964&auto=format&fit=crop', cost: 30, description: 'Extremely resilient.' },
      { name: 'Philodendron', image: 'https://cdn.pixabay.com/photo/2018/11/15/10/32/philodendron-3816941_1280.jpg', cost: 16, description: 'Heart-shaped leaves.' },
      { name: 'Chinese Evergreen', image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/houseplant-4850732_1280.jpg', cost: 22, description: 'Tolerates low light and dry air.' },
      { name: 'Dracaena', image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/leaves-4850731_1280.jpg', cost: 28, description: 'Architectural foliage.' }
    ]
  },
  {
    category: 'Decorative',
    plants: [
      { name: 'Monstera Deliciosa', image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/leaves-4850730_1280.jpg', cost: 35, description: 'Iconic split leaves.' },
      { name: 'Fiddle Leaf Fig', image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/fiddle-leaf-fig-5939185_1280.jpg', cost: 45, description: 'Large, violin-shaped leaves.' },
      { name: 'Calathea', image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/plant-4850734_1280.jpg', cost: 24, description: 'Beautifully patterned leaves.' },
      { name: 'String of Pearls', image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/string-of-pearls-5939183_1280.jpg', cost: 20, description: 'Unique trailing succulent.' },
      { name: 'Jade Plant', image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/crassula-3530415_1280.jpg', cost: 15, description: 'Brings good luck and prosperity.' },
      { name: 'Bird of Paradise', image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/leaves-4850728_1280.jpg', cost: 50, description: 'Elegant tropical plant.' }
    ]
  }
];

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isPlantInCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  return (
    <div className="product-page">
      <nav className="navbar">
        <div className="navbar-brand">
          <Leaf className="logo-icon" /> Paradise Nursery
        </div>
        <div className="navbar-links">
          <a href="#" onClick={() => setShowCart(false)}>Plants</a>
          <a href="#" onClick={() => window.location.reload()}>Home</a>
        </div>
        <div className="cart-icon-container" onClick={() => setShowCart(true)}>
          <ShoppingCart className="cart-icon" />
          <span className="cart-count">{totalQuantity}</span>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div className="product-grid-container">
          {plantsArray.map((category, index) => (
            <div key={index} className="category-section">
              <h2 className="category-title">{category.category}</h2>
              <div className="product-grid">
                {category.plants.map((plant, pIndex) => (
                  <div key={pIndex} className="product-card">
                    <img src={plant.image} alt={plant.name} className="product-image" />
                    <div className="product-info">
                      <h3 className="product-name">{plant.name}</h3>
                      <p className="product-description">{plant.description}</p>
                      <p className="product-cost">${plant.cost}</p>
                      <button 
                        className={`add-to-cart-btn ${isPlantInCart(plant.name) ? 'disabled' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={isPlantInCart(plant.name)}
                      >
                        {isPlantInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
