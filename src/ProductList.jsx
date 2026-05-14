import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

function ProductList() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    const [showCart, setShowCart] = useState(false);

    const plantsArray = [
        {
            category: "Air Purifying",
            plants: [
                { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", cost: "$15" },
                { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", cost: "$12" }
            ]
        },
        {
            category: "Aromatic",
            plants: [
                { name: "Lavender", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", cost: "$20" },
                { name: "Rosemary", image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg", cost: "$15" }
            ]
        },
        {
            category: "Low Maintenance",
            plants: [
                { name: "Aloe Vera", image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/aloe-vera-3283036_1280.jpg", cost: "$10" },
                { name: "Peace Lily", image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4269365_1280.jpg", cost: "$18" }
            ]
        }
    ];

    const handleAddToCart = (product) => {
        dispatch(addItem(product));
    };

    return (
        <div>
            <nav className="navbar">
                <div className="logo">Paradise Nursery</div>
                <div className="nav-links">
                    <a href="#">Home</a>
                    <a href="#">Plants</a>
                    <a href="#" className="cart-icon">
                        🛒 <span>{cartItems.reduce((total, item) => total + item.quantity, 0)}</span>
                    </a>
                </div>
            </nav>
            <div className="product-grid">
                {plantsArray.map((category, index) => (
                    <div key={index}>
                        <h2 className="category-title">{category.category}</h2>
                        <div className="plants-list">
                            {category.plants.map((plant, i) => (
                                <div className="product-card" key={i}>
                                    <img src={plant.image} alt={plant.name} />
                                    <h3>{plant.name}</h3>
                                    <p>{plant.cost}</p>
                                    <button 
                                        disabled={cartItems.some(item => item.name === plant.name)}
                                        onClick={() => handleAddToCart(plant)}
                                    >
                                        {cartItems.some(item => item.name === plant.name) ? "Added" : "Add to Cart"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;