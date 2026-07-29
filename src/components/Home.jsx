import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import './Home.css';

import drink1Img from '../assets/images/C1.png';
import drink2Img from '../assets/images/c2.png';
import drink3Img from '../assets/images/C3.png';
import drink4Img from '../assets/images/c4.png';
import drink5Img from '../assets/images/C5.png';

import { IoClose } from 'react-icons/io5';
import { FaShoppingBag, FaChevronRight } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa';
import { FaCheck } from 'react-icons/fa6';

const productsData = [
    {
        id: 1,
        name: 'Classic Cold Coffee',
        price: 32.00,
        rating: 4.5,
        reviews: 52,
        image: drink1Img,
        description: 'Experience the timeless taste of our Classic Cold Coffee. Brewed to perfection and chilled for a refreshing kick to jumpstart your day.'
    },
    {
        id: 2,
        name: 'Mocha Frappe',
        price: 45.00,
        rating: 4.5,
        reviews: 159,
        image: drink2Img,
        description: 'Indulge in a rich blend of premium chocolate and espresso. Topped with whipped cream, this Mocha Frappe is the ultimate sweet treat.'
    },
    {
        id: 3,
        name: 'Vanilla Iced Latte',
        price: 38.00,
        rating: 4.5,
        reviews: 52,
        image: drink3Img,
        description: 'Smooth, creamy, and infused with real vanilla bean. Our Vanilla Iced Latte is the perfect balance of bold espresso and sweet milky goodness.'
    },
    {
        id: 4,
        name: 'Chocolate Shake',
        price: 42.00,
        rating: 4.5,
        reviews: 159,
        image: drink4Img,
        description: 'A deeply satisfying Chocolate Shake made with decadent cocoa and thick cream. Every sip delivers a velvety, rich chocolate explosion.'
    },
    {
        id: 5,
        name: 'Bubble Gum Shake',
        price: 42.00,
        rating: 4.5,
        reviews: 159,
        image: drink5Img,
        description: 'Take a trip down memory lane with our vibrant Bubble Gum Shake. Sweet, colorful, and wildly fun, it is a favorite for the young at heart.'
    },
    
];

const orbitProducts = productsData.slice(0, 5);

export default function Home() {
    const [cart, setCart] = useState([]);
    const [addedItems, setAddedItems] = useState({});
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [showOrderPlaced, setShowOrderPlaced] = useState(false);
    
    const [activeId, setActiveId] = useState(orbitProducts[0].id);
    const cartBtnRef = useRef(null);
    
    const activeIndex = orbitProducts.findIndex(p => p.id === activeId);
    const activeProduct = orbitProducts[activeIndex];
    
    // Geometry for the orbit
    const angleGap = 35; // 35 degrees spacing
    const baseAngle = 180; // Base angle places active item perfectly vertically centered (middle-left of orbit)
    const radius = 450; // Radius of the dashed line (half of 900px)
    const orbitRotation = -activeIndex * angleGap;

    // Auto-scroll the orbit
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveId(prevId => {
                const currentIndex = orbitProducts.findIndex(p => p.id === prevId);
                const nextIndex = (currentIndex + 1) % orbitProducts.length;
                return orbitProducts[nextIndex].id;
            });
        }, 3000); // Rotate every 3 seconds
        
        return () => clearInterval(interval);
    }, []);

    const handleAddToCart = (product, e) => {
        if (addedItems[product.id]) return;

        setAddedItems(prev => ({ ...prev, [product.id]: true }));

        // Get the active product's image directly from the orbit
        const imgElement = document.querySelector('.active-product-img');

        if (imgElement && cartBtnRef.current) {
            const imgRect = imgElement.getBoundingClientRect();
            const cartRect = cartBtnRef.current.getBoundingClientRect();

            const flyingImg = document.createElement('img');
            flyingImg.src = product.image;
            flyingImg.className = 'flying-image';
            flyingImg.style.width = `${imgRect.width}px`;
            flyingImg.style.height = `${imgRect.height}px`;
            flyingImg.style.left = `${imgRect.left}px`;
            flyingImg.style.top = `${imgRect.top}px`;
            document.body.appendChild(flyingImg);

            const deltaX = (cartRect.left + cartRect.width / 2) - (imgRect.left + imgRect.width / 2);
            const deltaY = (cartRect.top + cartRect.height / 2) - (imgRect.top + imgRect.height / 2);

            gsap.to(flyingImg, {
                x: deltaX,
                duration: 0.8,
                ease: 'power1.inOut',
            });

            gsap.to(flyingImg, {
                y: deltaY,
                duration: 0.8,
                ease: 'back.in(1.5)',
                scale: 0.1,
                opacity: 0.5,
                rotation: 180,
                onComplete: () => {
                    flyingImg.remove();
                    setCart(prev => [...prev, product]);

                    gsap.fromTo(cartBtnRef.current,
                        { scale: 1 },
                        { scale: 1.1, yoyo: true, repeat: 1, duration: 0.15 }
                    );
                }
            });
        } else {
            setCart(prev => [...prev, product]);
        }

        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [product.id]: false }));
        }, 3000);
    };

    const handleCheckout = () => {
        if (cart.length === 0) return;
        setShowOrderPlaced(true);
        setTimeout(() => {
            setShowOrderPlaced(false);
            setCart([]);
            setIsCartOpen(false);
        }, 3000); // Popup stays for 3 seconds
    };

    const total = cart.reduce((acc, item) => acc + item.price, 0).toFixed(2);

    useEffect(() => {
        if (isCartOpen) {
            gsap.fromTo('.cart-popup',
                { opacity: 0, scale: 0.9, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power2.out' }
            );
        }
    }, [isCartOpen]);

    return (
        <div className="home-container">
            {/* The soft organic background shape */}
            <div className="organic-bg"></div>

            {/* Top Navigation */}
            <nav className="top-nav">
               
                
            </nav>

            {/* Left Content Area */}
            <div className="left-content">
                <div className="price-display">₹{activeProduct.price}</div>
                <h1 className="product-title">{activeProduct.name}</h1>
                <p className="product-description">
                    {activeProduct.description}
                </p>
                <button
                    className={`add-btn ${addedItems[activeProduct.id] ? 'added' : ''}`}
                    onClick={(e) => handleAddToCart(activeProduct, e)}
                >
                    {addedItems[activeProduct.id] ? (
                        <><FaCheck /> Added</>
                    ) : (
                        <>+ Add to Cart</>
                    )}
                </button>
            </div>

            {/* Right Orbit Area */}
            <div className="right-orbit">
                <div className="orbit-container">
                    <div className="orbit-dashed-line"></div>
                    
                    {/* The rotating container */}
                    <div 
                        className="orbit-rotator"
                        style={{
                            transform: `rotate(${orbitRotation}deg)`,
                            transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)'
                        }}
                    >
                        {orbitProducts.map((product, i) => {
                            const itemAngle = baseAngle + i * angleGap;
                            const isActive = i === activeIndex;
                            const counterRotation = -(itemAngle + orbitRotation);
                            
                            return (
                                <div 
                                    className="orbit-item-wrapper"
                                    key={product.id}
                                    style={{
                                        transform: `rotate(${itemAngle}deg) translateX(${radius}px)`
                                    }}
                                >
                                    <div 
                                        className="orbit-item-inner"
                                        onClick={() => setActiveId(product.id)}
                                        style={{
                                            transform: `rotate(${counterRotation}deg) scale(${isActive ? 1.7 : 0.7})`,
                                            transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s',
                                            zIndex: isActive ? 10 : 5
                                        }}
                                    >
                                        <img 
                                            src={product.image} 
                                            alt={product.name} 
                                            className={isActive ? 'active-product-img' : ''}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Floating Cart Widget */}
            <div className="cart-widget-container">
                {isCartOpen && (
                    <div className="cart-popup">
                        <div className="cart-header">
                            <div className="cart-title">
                                <FaShoppingBag /> Your Cart <span className="cart-count-badge">{cart.length}</span>
                            </div>
                            <button className="close-cart" onClick={() => setIsCartOpen(false)}>
                                <IoClose />
                            </button>
                        </div>

                        <div className="cart-items">
                            {cart.length === 0 ? (
                                <div className="empty-cart">Cart is empty</div>
                            ) : (
                                cart.map((item, index) => (
                                    <div className="cart-item" key={index}>
                                        <img src={item.image} alt={item.name} className="cart-item-image" />
                                        <div className="cart-item-details">
                                            <div className="cart-item-name">{item.name}</div>
                                        </div>
                                        <div className="cart-item-price">₹{item.price}</div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="cart-footer">
                            <div className="free-delivery">
                                <div className="delivery-progress-bar">
                                    <span className="delivery-truck">🚚</span>
                                </div>
                                <span className="delivery-text">Check delivery eligibility</span>
                            </div>
                            <div className="subtotal">
                                <span>Subtotal</span>
                                <span>₹{total}</span>
                            </div>
                            <button className="checkout-btn" onClick={handleCheckout}>
                                <span>Proceed to Checkout</span> <span>₹{total} <FaChevronRight /></span>
                            </button>
                        </div>
                    </div>
                )}

                <button
                    className={`floating-cart-btn ${isCartOpen ? 'hidden' : ''}`}
                    ref={cartBtnRef}
                    onClick={() => setIsCartOpen(true)}
                >
                    <div className="cart-icon-wrapper">
                        <FaShoppingBag color="#333" />
                        <div className="cart-count-badge">{cart.length}</div>
                    </div>
                </button>
            </div>

            {/* Neon Order Placed Popup */}
            {showOrderPlaced && (
                <div className="neon-order-popup-overlay">
                    <div className="neon-order-popup">
                        <h2>Order Placed!</h2>
                    </div>
                </div>
            )}
        </div>
    );
}
