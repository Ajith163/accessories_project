import React, { useState, useEffect } from 'react'
import backgroundImage from './assets/Group 831.webp'
import lipImage from './assets/Placement_Area1.png'
import faceImage from './assets/Placement_Area_2a5a1a48-51cc-4dd2-a552-a28c0f88da9f.webp'
import kitsImage from './assets/Placement_Area2.webp'
import projectImage from './assets/project.webp'
import card2Image from './assets/card2.jpg'
import card3Image from './assets/card3.jpg'
import card4Image from './assets/card4.jpg'
import card5Image from './assets/card5.jpg'
import card6Image from './assets/ard6.jpg'
import card7Image from './assets/card7.jpg'
import card8Image from './assets/card8.jpg'
import card9Image from './assets/card9.jpg'
import shadesImage from './assets/shades.png'
import lipsticksImage from './assets/lipsticks.png'
import plump1Image from './assets/plump1.jpg'
import plump2Image from './assets/plump2.jpg'
import plump3Image from './assets/plump3.jpg'
import plump4Image from './assets/plump4.webp'
import plump5Image from './assets/plump5.webp'
import plump6Image from './assets/plump6.webp'
import plump7Image from './assets/plump7.jpg'
import plump8Image from './assets/plump8.jpg'
import face from './assets/face.png'
import user1 from './assets/user1.png'
import user2 from './assets/user2.png'
import user3 from './assets/user3.png'
import user4 from './assets/user4.png'
import user5 from './assets/user5.png'
import user6 from './assets/user6.png'
import projectLogo from './assets/project-logo-wordmark-orangeHi-Res.png'
import './App.css'

// Data arrays for dynamic rendering
const products = [
  {
    id: 1,
    name: "PLUMP JUICE",
    description: "Plumping & hydrating lip oil",
    price: "£18.00",
    image: card2Image,
    colors: ["pink", "coral", "red"]
  },
  {
    id: 2,
    name: "EXTREME MATTE PLUMPING PRIMER",
    description: "Extreme plumping lip primer",
    price: "£16.00",
    image: card3Image,
    colors: []
  },
  {
    id: 3,
    name: "PLUMP & FILL",
    description: "Plumping lip liner",
    price: "£16.00",
    image: card4Image,
    colors: ["nude", "peach", "brown", "dark-brown", "red-brown", "red", "more"]
  },
  {
    id: 4,
    name: "ORANGE GLOW GLOSS",
    description: "High-shine plumping gloss",
    price: "£20.00",
    image: card5Image,
    colors: ["orange", "coral-glow", "sunset"]
  },
  {
    id: 5,
    name: "ORANGE VITAMIN C MASK",
    description: "Brightening & plumping mask",
    price: "£24.00",
    image: card6Image,
    colors: []
  }
]

const plumpProducts = [
  {
    id: 1,
    name: "PLUMP JUICE",
    details: "Coconut • Clear",
    price: "£18.00",
    image: plump1Image
  },
  {
    id: 2,
    name: "EXTREME PLUMP",
    details: "Mint • Clear",
    price: "£20.00",
    image: plump2Image
  },
  {
    id: 3,
    name: "PLUMP & FILL",
    details: "Berry • Pink",
    price: "£16.00",
    image: plump3Image
  },
  {
    id: 4,
    name: "ORANGE GLOW",
    details: "Orange • Glow",
    price: "£22.00",
    image: plump4Image
  },
  {
    id: 5,
    name: "VITAMIN C PLUMP",
    details: "Citrus • Clear",
    price: "£24.00",
    image: plump5Image
  },
  {
    id: 6,
    name: "MATTE PLUMP",
    details: "Nude • Matte",
    price: "£18.00",
    image: plump6Image
  },
  {
    id: 7,
    name: "GLOSSY PLUMP",
    details: "Red • Glossy",
    price: "£19.00",
    image: plump7Image
  },
  {
    id: 8,
    name: "HYDRATING PLUMP",
    details: "Aloe • Clear",
    price: "£21.00",
    image: plump8Image
  }
]

const userCards = [
  {
    id: 1,
    name: "Sarah",
    action: "trying our lip gloss",
    image: user1,
    productType: "lip-gloss"
  },
  {
    id: 2,
    name: "Alex",
    action: "loving the plumping effect",
    image: user2,
    productType: "plumper"
  },
  {
    id: 3,
    name: "Emma",
    action: "showing off the collection",
    image: user3,
    productType: "lipstick-set"
  },
  {
    id: 4,
    name: "Marcus",
    action: "applying the primer",
    image: user4,
    productType: "primer"
  },
  {
    id: 5,
    name: "Zoe",
    action: "testing the lip tint",
    image: user5,
    productType: "lip-tint"
  }
]

const runningTexts = [
  "CLINICALLY PROVEN TO PLUMP",
  "100% NATURAL",
  "VEGAN",
  "CRUELTY-FREE",
  "CERTIFIED ORGANIC"
]

const featuredTexts = [
  "FABULOUS",
  "CLOSER",
  "REFINERY29",
  "MAIL ONLINE",
  "THIS MORNING",
  "COSMOPOLITAN"
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearchBar, setShowSearchBar] = useState(false)

  // Search functionality
  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredPlumpProducts = plumpProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.details.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Scroll animation effect
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll(
      '.scroll-fade-in, .scroll-slide-left, .scroll-slide-right, .scroll-scale-in'
    )
    
    animatedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);
  return (
    <>
      <div className="top-banner">
        <div className="container">
          FREE UK SHIPPING ON ORDERS OVER £40
        </div>
      </div>

      <nav className="navbar">
      <div className="nav-logo">
        <img src={projectLogo} alt="PROJECT" className="logo-image" />
      </div>

      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((s) => !s)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`nav-menu ${menuOpen ? "open" : ""}`} role="menu">
        <div className="nav-group nav-left">
          <button className="nav-btn">SHOP</button>
          <button className="nav-btn">ABOUT</button>
          <button className="nav-btn">LEARN</button>
        </div>

        <div className="nav-group nav-right">
          <button 
            className="nav-btn" 
            onClick={() => setShowSearchBar(!showSearchBar)}
          >
            SEARCH
          </button>
          <button className="nav-btn cart-btn">
            CART <span className="cart-count">0</span>
          </button>
        </div>
      </div>

      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}
    </nav>

    {/* Search Bar */}
    {showSearchBar && (
      <div className="search-bar-container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
          <button 
            className="search-close-btn"
            onClick={() => setShowSearchBar(false)}
          >
            ✕
          </button>
        </div>
      </div>
    )}

    <div
      className="background-div"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
        <div className="content-box">
          <h1 className="title-animate">BIG LIPS,</h1>
          <h2 className="title-animate">BIGGER ENERGY</h2>
          <p className="text-animate">
            Our famous lip liner lines, fills and plumps so you can cheat
            your way to an instant lip lift.
          </p>
          <button className="cta-btn cta-animate">SHOP PLUMP & FILL</button>
        </div>
      </div>

      <div className="shop-section scroll-fade-in">
        <div className="container">
          <div className="shop-container">
          <div className="shop-card shop-card-lip">
            <div className="shop-image">
              <img src={lipImage} alt="Lip products" />
            </div>
            <div className="shop-overlay">
              <span className="shop-label">SHOP</span>
              <h3 className="shop-category">LIP</h3>
            </div>
          </div>

          <div className="shop-card shop-card-face">
            <div className="shop-image">
              <img src={faceImage} alt="Face products" />
            </div>
            <div className="shop-overlay">
              <span className="shop-label">SHOP</span>
              <h3 className="shop-category">FACE</h3>
            </div>
          </div>

          <div className="shop-card shop-card-kits">
            <div className="shop-image">
              <img src={kitsImage} alt="Beauty kits" />
            </div>
            <div className="shop-overlay">
              <span className="shop-label">SHOP</span>
              <h3 className="shop-category">KITS</h3>
            </div>
          </div>
          </div>
        </div>
      </div>

      <div className="running-text-section">
        <div className="running-text-container">
          {[...runningTexts, ...runningTexts].map((text, index) => (
            <React.Fragment key={index}>
              <span className="running-text">{text}</span>
              <span className="running-text-dot">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="best-in-plump-section scroll-scale-in">
        <div className="container">
          <div className="best-in-plump-container">
          <div className="best-in-plump-header">
            <h2 className="best-in-plump-title">BEST IN PLUMP</h2>
          </div>

          <div className="best-in-plump-content">
            <div className="static-shop-all-card">
              <div className="static-shop-all-image">
                <img src={projectImage} alt="SHOP ALL" />
                <div className="static-shop-all-overlay">
                  <div className="static-shop-all-content">
                    <div className="static-shop-all-brand">PROJECT FACE</div>
                    <button className="static-shop-all-btn">SHOP ALL</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="product-carousel-container">
              <div className="product-carousel">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="product-card">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <h3 className="product-title">{product.name}</h3>
                      <p className="product-description">{product.description}</p>
                      <p className="product-price">{product.price}</p>
                      {product.colors.length > 0 && (
                        <div className="color-swatches">
                          {product.colors.map((color, index) => (
                            <div key={index} className={`swatch swatch-${color}`}></div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {filteredProducts.map((product) => (
                  <div key={`duplicate-${product.id}`} className="product-card">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <h3 className="product-title">{product.name}</h3>
                      <p className="product-description">{product.description}</p>
                      <p className="product-price">{product.price}</p>
                      {product.colors.length > 0 && (
                        <div className="color-swatches">
                          {product.colors.map((color, index) => (
                            <div key={index} className={`swatch swatch-${color}`}></div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      <div className="products-proven-section scroll-slide-left">
        <div className="container">
          <div className="products-proven-container">
          <div className="product-swatches">
            <img src={shadesImage} alt="Product shades" className="shades-image" />
          </div>

          <div className="products-proven-content">
            <h2 className="products-proven-title">
              PRODUCTS PROVEN<br />
              TO PLUMP
            </h2>
            <p className="products-proven-description">
              Clean, conscious and clinically proven, our plumpers deliver real results so you can plump up your beauty, naturally.
            </p>
            <button className="products-proven-btn">SEE THE RESULTS</button>
          </div>
          </div>
        </div>
      </div>

      <div className="your-lips-section scroll-slide-right">
        <div className="container">
          <div className="your-lips-container">
          <div className="promotional-panel">
            <div className="promotional-image">
              <img src={lipsticksImage} alt="Your Lips But Juicier" />
              <div className="promotional-overlay">
                <div className="trending-badge">TRENDING ON TIKTOK</div>
                <h2 className="promotional-title">
                  YOUR LIPS<br />
                  BUT JUICIER
                </h2>
              </div>
            </div>
          </div>

          <div className="product-cards-panel">
            <div className="product-cards-grid">
              {filteredPlumpProducts.map((product) => (
                <div key={product.id} className="plump-product-card">
                  <div className="plump-product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="plump-product-info">
                    <h3 className="plump-product-name">{product.name}</h3>
                    <p className="plump-product-details">{product.details}</p>
                    <p className="plump-product-price">{product.price}</p>
                    <button className="plump-add-to-cart-btn">ADD TO CART</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>

      <div className="featured-in-section">
        <div className="container">
          <div className="featured-in-container">
            <h2 className="featured-in-title">FEATURED IN</h2>
          </div>
        </div>
      </div>

      <div className="featured-running-text-section">
        <div className="featured-running-text-container">
          {[...featuredTexts, ...featuredTexts].map((text, index) => (
            <React.Fragment key={index}>
              <span className="featured-running-text">{text}</span>
              <span className="featured-running-text-dot">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="plumping-kits-section scroll-fade-in">
        <div className="container">
          <div className="plumping-kits-container">
          <div className="plumping-kits-header">
            <h2 className="plumping-kits-title">PLUMPING KITS</h2>
            <button className="plumping-kits-shop-btn">SHOP ALL KITS</button>
          </div>

          <div className="plumping-kits-grid">

            <div className="plumping-kit-card">
              <div className="kit-discount-badge">22% OFF</div>
              <div className="kit-product-image">
                <img src={projectImage} alt="The Full Works Kit" />
              </div>
              <div className="kit-product-info">
                <h3 className="kit-product-name">THE FULL WORKS</h3>
                <p className="kit-product-description">Buff, prep & plump kit</p>
                <div className="kit-price-container">
                  <span className="kit-current-price">£42.00</span>
                  <span className="kit-original-price">£54.00</span>
                </div>
              </div>
            </div>

            <div className="plumping-kit-card">
              <div className="kit-discount-badge">16% OFF</div>
              <div className="kit-product-image">
                <img src={card2Image} alt="Filter Free Kit" />
              </div>
              <div className="kit-product-info">
                <h3 className="kit-product-name">FILTER FREE</h3>
                <p className="kit-product-description">Smooth, plump & prep kit</p>
                <div className="kit-price-container">
                  <span className="kit-current-price">£35.00</span>
                  <span className="kit-original-price">£42.00</span>
                </div>
              </div>
            </div>

            <div className="plumping-kit-card">
              <div className="kit-discount-badge">27% OFF</div>
              <div className="kit-product-image">
                <img src={card3Image} alt="Plump & Fill Liner Bundles" />
              </div>
              <div className="kit-product-info">
                <h3 className="kit-product-name">PLUMP & FILL LINER BUNDLES</h3>
                <p className="kit-product-description">Plumping lip liner kit</p>
                <div className="kit-price-container">
                  <span className="kit-current-price">£35.00</span>
                  <span className="kit-original-price">£48.00</span>
                </div>
                <div className="kit-color-swatches">
                  <div className="kit-swatch red-brown-swatch"></div>
                  <div className="kit-swatch nude-swatch"></div>
                  <div className="kit-swatch pink-swatch"></div>
                </div>
              </div>
            </div>

            <div className="plumping-kit-card">
              <div className="kit-discount-badge">20% OFF</div>
              <div className="kit-product-image">
                <img src={card4Image} alt="Prep & Plump Kit" />
              </div>
              <div className="kit-product-info">
                <h3 className="kit-product-name">PREP & PLUMP</h3>
                <p className="kit-product-description">Prime, hydrate & plump kit</p>
                <div className="kit-price-container">
                  <span className="kit-current-price">£24.00</span>
                  <span className="kit-original-price">£30.00</span>
                </div>
              </div>
            </div>

            <div className="plumping-kits-duplicates">
              <div className="plumping-kit-card">
                <div className="kit-discount-badge">22% OFF</div>
                <div className="kit-product-image">
                  <img src={projectImage} alt="The Full Works Kit" />
                </div>
                <div className="kit-product-info">
                  <h3 className="kit-product-name">THE FULL WORKS</h3>
                  <p className="kit-product-description">Buff, prep & plump kit</p>
                  <div className="kit-price-container">
                    <span className="kit-current-price">£42.00</span>
                    <span className="kit-original-price">£54.00</span>
                  </div>
                </div>
              </div>

              <div className="plumping-kit-card">
                <div className="kit-discount-badge">16% OFF</div>
                <div className="kit-product-image">
                  <img src={card2Image} alt="Filter Free Kit" />
                </div>
                <div className="kit-product-info">
                  <h3 className="kit-product-name">FILTER FREE</h3>
                  <p className="kit-product-description">Smooth, plump & prep kit</p>
                  <div className="kit-price-container">
                    <span className="kit-current-price">£35.00</span>
                    <span className="kit-original-price">£42.00</span>
                  </div>
                </div>
              </div>

              <div className="plumping-kit-card">
                <div className="kit-discount-badge">27% OFF</div>
                <div className="kit-product-image">
                  <img src={card3Image} alt="Plump & Fill Liner Bundles" />
                </div>
                <div className="kit-product-info">
                  <h3 className="kit-product-name">PLUMP & FILL LINER BUNDLES</h3>
                  <p className="kit-product-description">Plumping lip liner kit</p>
                  <div className="kit-price-container">
                    <span className="kit-current-price">£35.00</span>
                    <span className="kit-original-price">£48.00</span>
                  </div>
                  <div className="kit-color-swatches">
                    <div className="kit-swatch red-brown-swatch"></div>
                    <div className="kit-swatch nude-swatch"></div>
                    <div className="kit-swatch pink-swatch"></div>
                  </div>
                </div>
              </div>

              <div className="plumping-kit-card">
                <div className="kit-discount-badge">20% OFF</div>
                <div className="kit-product-image">
                  <img src={card4Image} alt="Prep & Plump Kit" />
                </div>
                <div className="kit-product-info">
                  <h3 className="kit-product-name">PREP & PLUMP</h3>
                  <p className="kit-product-description">Prime, hydrate & plump kit</p>
                  <div className="kit-price-container">
                    <span className="kit-current-price">£24.00</span>
                    <span className="kit-original-price">£30.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      <div className="made-to-plump-section scroll-scale-in">
        <div className="container">
          <div className="made-to-plump-container">
          <div className="face-image-panel">
            <img src={face} alt="Made to Plump for Everyone" />
          </div>

          <div className="vertical-text-panel">
            <div className="vertical-text-container">
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
              <span className="vertical-text">YOU ARE YOUR BEST PROJECT</span>
            </div>
          </div>

          <div className="text-content-panel">
            <div className="text-content">
              <h2 className="main-heading">
                <span className="heading-line">MADE TO PLUMP,</span>
                <span className="heading-line">MADE FOR</span>
                <span className="heading-line">EVERYONE</span>
              </h2>
              
              <p className="description-text">
                We're here to empower you to celebrate your natural beauty and have fun while doing it. That's why we've created derm-approved, clean and conscious plumpers that you can actually feel good about obsessing over.
              </p>
              
              <button className="discover-more-btn">DISCOVER MORE</button>
            </div>
          </div>
          </div>
        </div>
      </div>

      <div className="social-media-section scroll-fade-in">
        <div className="container">
          <div className="social-media-container">
            {/* Header */}
            <div className="social-header">
              <h2 className="social-brand">@PROJECT_COSMETICS</h2>
              <button className="follow-us-btn">FOLLOW US</button>
            </div>

            <div className="carousel-wrapper">
              <div className="user-carousel">
                {userCards.map((user) => (
                  <div key={user.id} className="user-card">
                    <div className="user-image">
                      <img src={user.image} alt={user.name} />
                      <div className="product-overlay">
                        <div className={`product-item product-${user.productType}`}></div>
                      </div>
                    </div>
                    <div className="user-info">
                      <span className="user-name">{user.name}</span>
                      <span className="user-action">{user.action}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="newsletter-section scroll-slide-left" style={{position: 'relative',top:"100px",border:'1px solid orange',borderRadius:'20px'}}>
        <div className="container">
          <div className="newsletter-container">
            <div className="newsletter-content">
              <div className="newsletter-text">
                <h2 className="newsletter-title">GET ON THE VIP LIST</h2>
                <p className="newsletter-subtitle">Sign up for 15% off and be the first to know about our latest offers & news</p>
              </div>
              
              <div className="newsletter-form">
                <div className="newsletter-inputs">
                  <input 
                  style={{borderRadius: '36px'}}
                    type="text" 
                    placeholder="Your Name" 
                    className="newsletter-input"
                  />
                  <input 
                                    style={{borderRadius: '36px'}}
                    type="email" 
                    placeholder="Your email" 
                    className="newsletter-input"
                  />
                </div>
                <button className="newsletter-btn"                  style={{borderRadius: '36px'}}
                >SIGN UP</button>
                <p className="newsletter-disclaimer">*By signing up, you agree to our Privacy Policy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer-section scroll-fade-in">
        <div className="container">
          <div className="footer-container">
            <div className="footer-content">
              <div className="footer-nav">
                <div className="footer-column">
                  <h3 className="footer-heading">SHOP</h3>
                  <ul className="footer-links">
                    <li><a href="#" className="footer-link">Lip</a></li>
                    <li><a href="#" className="footer-link">Face</a></li>
                    <li><a href="#" className="footer-link">Kits</a></li>
                    <li><a href="#" className="footer-link">Shop All</a></li>
                  </ul>
                </div>

                <div className="footer-column">
                  <h3 className="footer-heading">ABOUT</h3>
                  <ul className="footer-links">
                    <li><a href="#" className="footer-link">Our Story</a></li>
                    <li><a href="#" className="footer-link">Clinically Proven</a></li>
                  </ul>
                </div>

                <div className="footer-column">
                  <h3 className="footer-heading">HELP</h3>
                  <ul className="footer-links">
                    <li><a href="#" className="footer-link">Contact Us</a></li>
                    <li><a href="#" className="footer-link">FAQs</a></li>
                  </ul>
                </div>
              </div>

              <div className="footer-social">
                <a href="#" className="social-icon facebook">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="#" className="social-icon instagram">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/>
                    <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="2"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </a>
                <a href="#" className="social-icon tiktok">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M19.321 9.801c.176.927.546 1.795 1.066 2.547.52.752 1.174 1.363 1.913 1.797v-5.344c-.739.434-1.393 1.045-1.913 1.797-.52.752-.89 1.62-1.066 2.547z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M19.321 9.801c-.176-.927-.546-1.795-1.066-2.547-.52-.752-1.174-1.363-1.913-1.797v5.344c.739-.434 1.393-1.045 1.913-1.797.52-.752.89-1.62 1.066-2.547z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M13.342 15.5c-.739.434-1.393 1.045-1.913 1.797-.52.752-.89 1.62-1.066 2.547-.176.927-.176 1.898 0 2.825.176.927.546 1.795 1.066 2.547.52.752 1.174 1.363 1.913 1.797" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
