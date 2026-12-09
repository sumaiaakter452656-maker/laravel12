import React from 'react'
import Navbar from '@/Components/Navbar'
function Home_1() {
  return (
    <>
    <Navbar />
    <br />
    
    <div>
  <meta charSet="utf-8" />
  <meta httpEquiv="x-ua-compatible" content="ie=edge" />
  <title>Orfarm - Multipurpose eCommerce HTML5 Template </title>
  <meta name="description" content />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  {/* Place favicon.ico in the root directory */}
  <link rel="shortcut icon" type="image/x-icon" href="assets/img/logo/favicon.png" />
  {/* CSS here */}
  <link rel="stylesheet" href="assets/css/bootstrap.min.css" />
  <link rel="stylesheet" href="assets/css/animate.css" />
  <link rel="stylesheet" href="assets/css/swiper-bundle.css" />
  <link rel="stylesheet" href="assets/css/slick.css" />
  <link rel="stylesheet" href="assets/css/magnific-popup.css" />
  <link rel="stylesheet" href="assets/css/spacing.css" />
  <link rel="stylesheet" href="assets/css/meanmenu.css" />
  <link rel="stylesheet" href="assets/css/nice-select.css" />
  <link rel="stylesheet" href="assets/css/fontawesome.min.css" />
  <link rel="stylesheet" href="assets/css/icon-dukamarket.css" />
  <link rel="stylesheet" href="assets/css/main.css" />
  {/* Scroll-top */}
  <button className="scroll-top scroll-to-target" data-target="html">
    <i className="icon-chevrons-up" />
  </button>
  {/* Scroll-top-end*/}
  {/* header-area-start */}
  <header>
    <div className="header__top theme-bg-1 d-none d-md-block">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <div className="header__top-left">
              <span>Due to the <strong>COVID-19</strong> epidemic, orders may be processed with a slight delay.</span>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="header__top-right d-flex align-items-center">
              <div className="header__top-link">
                <a href="#">Store Location</a>
                <a href="#">Order Tracking</a>
                <a href="faq.html">FAQs</a>
              </div>
              <div className="header__lang">
                <span className="header__lang-select">English <i className="far fa-angle-down" /></span>
                <ul className="header__lang-submenu">
                  <li>
                    <a href="#">Australia</a>
                  </li>
                  <li>
                    <a href="#">Spain</a>
                  </li>
                  <li>
                    <a href="#">Brazil</a>
                  </li>
                  <li>
                    <a href="#">English</a>
                  </li>
                  <li>
                    <a href="#">France</a>
                  </li>
                  <li>
                    <a href="#">United States</a>
                  </li>
                </ul>
              </div>
              <div className="header__top-price">
                <select>
                  <option>USD</option>
                  <option>ARS</option>
                  <option>AUD</option>
                  <option>BRL</option>
                  <option>GBP</option>
                  <option>DKK</option>
                  <option>EUR</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div id="header-sticky" className="header__main-area d-none d-xl-block">
      <div className="container">
        <div className="header__for-megamenu p-relative">
          <div className="row align-items-center">
            <div className="col-xl-3">
              <div className="header__logo">
                <a href="index.html"><img src="assets/img/logo/logo.png" alt="logo" /></a>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="header__menu main-menu text-center">
                <nav id="mobile-menu">
                  <ul>
                    <li className="has-dropdown has-homemenu">
                      <a href="index.html">Home</a>
                      <ul className="sub-menu home-menu-style">
                        <li>
                          <a href="index.html"><img src="assets/img//header/home1-1.jpg" alt /> Home Page V1</a>
                        </li>
                        <li>
                          <a href="index-2.html"><img src="assets/img//header/home2-1.jpg" alt /> Home Page V2</a>
                        </li>
                        <li>
                          <a href="index-3.html"><img src="assets/img//header/home3-1.jpg" alt /> Home Page V3</a>
                        </li>
                        <li>
                          <a href="index-4.html"><img src="assets/img//header/home4-1.jpg" alt /> Home Page V4</a>
                        </li>
                        <li>
                          <a href="index-5.html"><img src="assets/img//header/home5-1.jpg" alt /> Home Page V5</a>
                        </li>
                        <li>
                          <a href="index-6.html"><img src="assets/img//header/home6-1.jpg" alt /> Home Page V6</a>
                        </li>
                      </ul>
                    </li>
                    <li className="has-dropdown has-megamenu">
                      <a href="course-grid.html">Shop</a>
                      <ul className="sub-menu mega-menu" data-background="assets/img/banner/mega-menu-shop-1.jpg">
                        <li>
                          <a className="mega-menu-title">Shop layout</a>
                          <ul>
                            <li><a href="shop-left-sidebar.html">Shop With Banner </a></li>
                            <li><a href="shop-3.html">Shop Without Banner</a></li>
                            <li><a href="shop-2.html">Shop Version</a></li>
                            <li><a href="shop-left-sidebar.html">Shop Left sidebar</a></li>
                            <li><a href="shop-right-sidebar.html">Shop Right sidebar</a></li>
                            <li><a href="shop-list-view.html">Shop List view</a></li>
                          </ul>
                        </li>
                        <li>
                          <a className="mega-menu-title">Product layout</a>
                          <ul>
                            <li><a href="shop-details-3.html">Image scroll</a></li>
                            <li><a href="shop-details-grid.html">Product grid</a></li>
                            <li><a href="shop-details-top.html">Top Thumb Product</a></li>
                            <li><a href="shop-details.html">Bottom Thumb Product</a></li>
                            <li><a href="shop-details-4.html">Simple Product</a></li>
                          </ul>
                        </li>
                        <li>
                          <a className="mega-menu-title">Product type</a>
                          <ul>
                            <li><a href="shop-details.html">Products Simple</a></li>
                            <li><a href="shop-details-grid.html">Products Group</a></li>
                            <li><a href="shop-details-3.html">Products Variable</a></li>
                            <li><a href="shop-details-3.html">Special</a></li>
                            <li><a href="shop-details-4.html">Decoration</a></li>
                            <li><a href="shop-details-top.html">Contruction</a></li>
                          </ul>
                        </li>
                        <li>
                          <a className="mega-menu-title">Product category</a>
                          <ul>
                            <li><a href="shop-details.html">Fresh bakery</a></li>
                            <li><a href="shop-details-3.html">Fresh fruits</a></li>
                            <li><a href="shop-details-4.html">Fresh meat</a></li>
                            <li><a href="shop-details.html">Fruit drink</a></li>
                            <li><a href="shop-details.html">Fresh bakery</a></li>
                            <li><a href="shop-details-grid.html">Biscuits snack</a></li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                    <li className="has-dropdown">
                      <a href="blog.html">Blog</a>
                      <ul className="sub-menu">
                        <li><a href="blog.html">Big image</a></li>
                        <li><a href="blog-right-sidebar.html">Right sidebar</a></li>
                        <li><a href="blog-left-sidebar.html">Left sidebar</a></li>
                        <li><a href="blog-details.html">Single Post</a></li>
                      </ul>
                    </li>
                    <li className="has-dropdown">
                      <a href="about.html">Pages</a>
                      <ul className="sub-menu">
                        <li><a href="shop-location.html">Shop Location One</a></li>
                        <li><a href="shop-location-2.html">Shop Location Two</a></li>
                        <li><a href="faq.html">FAQs</a></li>
                        <li><a href="checkout.html">Checkout</a></li>
                        <li><a href="cart.html">Cart Page</a></li>
                        <li><a href="wishlist.html">Wishlist</a></li>
                        <li><a href="log-in.html">Sign In</a></li>
                        <li><a href="comming-soon.html">Coming soon</a></li>
                        <li><a href="404.html">Page 404</a></li>
                      </ul>
                    </li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="contact.html">Contact Us</a></li>
                  </ul>
                </nav>
              </div>
            </div>
            <div className="col-xl-3">
              <div className="header__info d-flex align-items-center">
                <div className="header__info-search tpcolor__purple ml-10">
                  <button className="tp-search-toggle"><i className="icon-search" /></button>
                </div>
                <div className="header__info-user tpcolor__yellow ml-10">
                  <a href="log-in.html"><i className="icon-user" /></a>
                </div>
                <div className="header__info-wishlist tpcolor__greenish ml-10">
                  <a href="wishlist.html"><i className="icon-heart icons" /></a>
                </div>
                <div className="header__info-cart tpcolor__oasis ml-10 tp-cart-toggle">
                  <button><i><img src="assets/img/icon/cart-1.svg" alt /></i>
                    <span>5</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* header-search */}
    <div className="tpsearchbar tp-sidebar-area">
      <button className="tpsearchbar__close"><i className="icon-x" /></button>
      <div className="search-wrap text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-6 pt-100 pb-100">
              <h2 className="tpsearchbar__title">What Are You Looking For?</h2>
              <div className="tpsearchbar__form">
                <form action="#">
                  <input type="text" name="search" placeholder="Search Product..." />
                  <button className="tpsearchbar__search-btn"><i className="icon-search" /></button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="search-body-overlay" />
    {/* header-search-end */}
    {/* header-cart-start */}
    <div className="tpcartinfo tp-cart-info-area p-relative">
      <button className="tpcart__close"><i className="icon-x" /></button>
      <div className="tpcart">
        <h4 className="tpcart__title">Your Cart</h4>
        <div className="tpcart__product">
          <div className="tpcart__product-list">
            <ul>
              <li>
                <div className="tpcart__item">
                  <div className="tpcart__img">
                    <img src="assets/img/product/products1-min.jpg" alt />
                    <div className="tpcart__del">
                      <a href="#"><i className="icon-x-circle" /></a>
                    </div>
                  </div>
                  <div className="tpcart__content">
                    <span className="tpcart__content-title"><a href="shop-details.html">Stacy's Pita Chips Parmesan Garlic &amp; Herb From Nature</a>
                    </span>
                    <div className="tpcart__cart-price">
                      <span className="quantity">1 x</span>
                      <span className="new-price">$162.80</span>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <div className="tpcart__item">
                  <div className="tpcart__img">
                    <img src="assets/img/product/products12-min.jpg" alt />
                    <div className="tpcart__del">
                      <a href="#"><i className="icon-x-circle" /></a>
                    </div>
                  </div>
                  <div className="tpcart__content">
                    <span className="tpcart__content-title"><a href="shop-details.html">Banana, Beautiful Skin, Good For Health 1Kg</a>
                    </span>
                    <div className="tpcart__cart-price">
                      <span className="quantity">1 x</span>
                      <span className="new-price">$138.00</span>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <div className="tpcart__item">
                  <div className="tpcart__img">
                    <img src="assets/img/product/products3-min.jpg" alt />
                    <div className="tpcart__del">
                      <a href="#"><i className="icon-x-circle" /></a>
                    </div>
                  </div>
                  <div className="tpcart__content">
                    <span className="tpcart__content-title"><a href="shop-details.html">Quaker Popped Rice Crisps Snacks Chocolate</a>
                    </span>
                    <div className="tpcart__cart-price">
                      <span className="quantity">1 x</span>
                      <span className="new-price">$162.8</span>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div className="tpcart__checkout">
            <div className="tpcart__total-price d-flex justify-content-between align-items-center">
              <span> Subtotal:</span>
              <span className="heilight-price"> $300.00</span>
            </div>
            <div className="tpcart__checkout-btn">
              <a className="tpcart-btn mb-10" href="cart.html">View Cart</a>
              <a className="tpcheck-btn" href="checkout.html">Checkout</a>
            </div>
          </div>
        </div>
        <div className="tpcart__free-shipping text-center">
          <span>Free shipping for orders <b>under 10km</b></span>
        </div>
      </div>
    </div>
    <div className="cartbody-overlay" />
    {/* header-cart-end */}
    {/* mobile-menu-area */}
    <div id="header-sticky-2" className="tpmobile-menu secondary-mobile-menu d-xl-none">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-4 col-3 col-sm-3">
            <div className="mobile-menu-icon">
              <button className="tp-menu-toggle"><i className="icon-menu1" /></button>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-6 col-sm-4">
            <div className="header__logo text-center">
              <a href="index.html"><img src="assets/img/logo/logo.png" alt="logo" /></a>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-3 col-sm-5">
            <div className="header__info d-flex align-items-center">
              <div className="header__info-search tpcolor__purple ml-10 d-none d-sm-block">
                <button className="tp-search-toggle"><i className="icon-search" /></button>
              </div>
              <div className="header__info-user tpcolor__yellow ml-10 d-none d-sm-block">
                <a href="#"><i className="icon-user" /></a>
              </div>
              <div className="header__info-wishlist tpcolor__greenish ml-10 d-none d-sm-block">
                <a href="#"><i className="icon-heart icons" /></a>
              </div>
              <div className="header__info-cart tpcolor__oasis ml-10 tp-cart-toggle">
                <button><i><img src="assets/img/icon/cart-1.svg" alt /></i>
                  <span>5</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="body-overlay" />
    {/* mobile-menu-area-end */}
    {/* sidebar-menu-area */}
    <div className="tpsideinfo">
      <button className="tpsideinfo__close">Close<i className="fal fa-times ml-10" /></button>
      <div className="tpsideinfo__search text-center pt-35">
        <span className="tpsideinfo__search-title mb-20">What Are You Looking For?</span>
        <form action="#">
          <input type="text" placeholder="Search Products..." />
          <button><i className="icon-search" /></button>
        </form>
      </div>
      <div className="tpsideinfo__nabtab">
        <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
          <li className="nav-item" role="presentation">
            <button className="nav-link active" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home" aria-selected="true">Menu</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className="nav-link" id="pills-profile-tab" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile" aria-selected="false">Categories</button>
          </li>
        </ul>
        <div className="tab-content" id="pills-tabContent">
          <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab" tabIndex={0}>
            <div className="mobile-menu" />
          </div>
          <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab" tabIndex={0}>
            <div className="tpsidebar-categories">
              <ul>
                <li><a href="shop-details.html">Dairy Farm</a></li>
                <li><a href="shop-details.html">Healthy Foods</a></li>
                <li><a href="shop-details.html">Lifestyle</a></li>
                <li><a href="shop-details.html">Organics</a></li>
                <li><a href="shop-details.html">Photography</a></li>
                <li><a href="shop-details.html">Shopping</a></li>
                <li><a href="shop-details.html">Tips &amp; Tricks</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="tpsideinfo__account-link">							
        <a href="log-in.html"><i className="icon-user icons" /> Login / Register</a>
      </div>
      <div className="tpsideinfo__wishlist-link">
        <a href="wishlist.html" target="_parent"><i className="icon-heart" /> Wishlist</a>
      </div>
    </div> 
    {/* sidebar-menu-area-end */}
  </header>
  {/* header-area-end */}
  <main>
    {/* slider-area-start */}
    <section className="slider-area tpslider-delay">
      <div className="swiper-container tp-slider6">
        <div className="swiper-wrapper">
          <div className="swiper-slide tpslider__bg6" data-background="assets/img/slider/slider-bg-9.jpg">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="tpslider__five__wrapper pt-130 text-center">
                    <div className="tpslider__five__brand mb-10">
                      <img src="assets/img/slider/slider-logo-1.png" alt="logo" />
                    </div>
                    <div className="tpslider__five__contact">
                      <h3 className="tpslider__five__title mb-25">Top Quality</h3>
                      <p>Our fresh Vietnamese vegetable rolls look taste even better.</p>
                      <div className="tpslider__five__btn">
                        <a className="tp-btn" href="shop-3.html">Shop Now</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="swiper-slide tpslider__bg6" data-background="assets/img/slider/slider-bg-10.jpg">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="tpslider__five__wrapper pt-130 text-center">
                    <div className="tpslider__five__brand mb-10">
                      <img src="assets/img/slider/slider-logo-2.png" alt="logo" />
                    </div>
                    <div className="tpslider__five__contact">
                      <h3 className="tpslider__five__title mb-25">High Quality</h3>
                      <p>Our fresh Vietnamese vegetable rolls look taste even better.</p>
                      <div className="tpslider__five__btn">
                        <a className="tp-btn" href="shop-3.html">Shop Now</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="swiper-slide tpslider__bg6" data-background="assets/img/slider/slider-bg-11.jpg">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="tpslider__five__wrapper pt-130 text-center">
                    <div className="tpslider__five__brand mb-10">
                      <img src="assets/img/slider/slider-logo-3.png" alt="logo" />
                    </div>
                    <div className="tpslider__five__contact">
                      <h3 className="tpslider__five__title mb-25">Fresh Beef</h3>
                      <p>Our fresh Vietnamese vegetable rolls look taste even better.</p>
                      <div className="tpslider__five__btn">
                        <a className="tp-btn" href="shop-3.html">Shop Now</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="tpslider__arrow d-none  d-xxl-block">
            <button className="tpsliderarrow tpslider__arrow-prv tpslider__prv6">
              <i className="icon-chevron-left" />
            </button>
            <button className="tpsliderarrow tpslider__arrow-nxt tpslider__nxt6">
              <i className="icon-chevron-right" />
            </button>
          </div>
          <div className="slider-pagination-6" />
        </div>
      </div>
    </section>
    {/* slider-area-end */}
    {/* cart-area-start */}
    <section className="cart-area grey-bg pt-80 pb-75">
      <div className="container">
        <div className="swiper-container product-details-active">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="tpcartitem">
                <div className="tpcartitem__thumb mb-15">
                  <a href="#"><img src="assets/img/cart/cart-1.jpg" alt /></a>
                </div>
                <div className="tpcartitem__content">
                  <h3 className="tpcartitem__title mb-15"><a href="shop-3.html">Fresh Vegetables</a></h3>
                  <ul>
                    <li><a href="shop-details-3.html">Exotic Fruits &amp; Veggies</a></li>
                    <li><a href="shop-details-3.html">Fresh Fruits</a></li>
                    <li><a href="shop-details-3.html">Fresh Vegetables</a></li>
                    <li><a href="shop-details-3.html">Herbs &amp; Seasonings</a></li>
                  </ul>
                  <span className="tpcartitem__all"><a href="shop-3.html">See All <i className="icon-chevron-right" /></a>
                  </span>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpcartitem">
                <div className="tpcartitem__thumb mb-15">
                  <a href="#"><img src="assets/img/cart/cart-2.jpg" alt /></a>
                </div>
                <div className="tpcartitem__content">
                  <h3 className="tpcartitem__title mb-15"><a href="shop-details-3.html">Fresh Fruits</a></h3>
                  <ul>
                    <li><a href="shop-details-4.html">Exotic Fruits &amp; Veggies</a></li>
                    <li><a href="shop-details-3.html">Fresh Fruits</a></li>
                    <li><a href="shop-details-4.html">Fresh Vegetables</a></li>
                    <li><a href="shop-details-4.html">Herbs &amp; Seasonings</a></li>
                  </ul>
                  <span className="tpcartitem__all"><a href="shop-3.html">See All <i className="icon-chevron-right" /></a>
                  </span>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpcartitem">
                <div className="tpcartitem__thumb mb-15">
                  <a href="#"><img src="assets/img/cart/cart-3.jpg" alt /></a>
                </div>
                <div className="tpcartitem__content">
                  <h3 className="tpcartitem__title mb-15"><a href="shop-details-3.html">Fruit Drink</a></h3>
                  <ul>
                    <li><a href="shop-details-3.html">Exotic Fruits &amp; Veggies</a></li>
                    <li><a href="shop-details-3.html">Fresh Fruits</a></li>
                    <li><a href="shop-details-3.html">Fresh Vegetables</a></li>
                    <li><a href="shop-details-3.html">Herbs &amp; Seasonings</a></li>
                  </ul>
                  <span className="tpcartitem__all"><a href="shop-3.html">See All <i className="icon-chevron-right" /></a>
                  </span>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpcartitem">
                <div className="tpcartitem__thumb mb-15">
                  <a href="#"><img src="assets/img/cart/cart-4.jpg" alt /></a>
                </div>
                <div className="tpcartitem__content">
                  <h3 className="tpcartitem__title mb-15"><a href="shop-details-4.html">Biscuits Snack</a></h3>
                  <ul>
                    <li><a href="shop-details-top.html">Exotic Fruits &amp; Veggies</a></li>
                    <li><a href="shop-details-3.html">Fresh Fruits</a></li>
                    <li><a href="shop-details-4.html">Fresh Vegetables</a></li>
                    <li><a href="shop-details-top.html">Herbs &amp; Seasonings</a></li>
                  </ul>
                  <span className="tpcartitem__all"><a href="shop-3.html">See All <i className="icon-chevron-right" /></a>
                  </span>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpcartitem">
                <div className="tpcartitem__thumb mb-15">
                  <a href="#"><img src="assets/img/cart/cart-5.jpg" alt /></a>
                </div>
                <div className="tpcartitem__content">
                  <h3 className="tpcartitem__title mb-15"><a href="shop-details-3.html">Meat &amp; Eggs</a></h3>
                  <ul>
                    <li><a href="shop-details-grid.html">Exotic Fruits &amp; Veggies</a></li>
                    <li><a href="shop-details-3.html">Fresh Fruits</a></li>
                    <li><a href="shop-details-4.html">Fresh Vegetables</a></li>
                    <li><a href="shop-details-grid.html">Herbs &amp; Seasonings</a></li>
                  </ul>
                  <span className="tpcartitem__all"><a href="shop-3.html">See All <i className="icon-chevron-right" /></a>
                  </span>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpcartitem">
                <div className="tpcartitem__thumb mb-15">
                  <a href="#"><img src="assets/img/cart/cart-6.jpg" alt /></a>
                </div>
                <div className="tpcartitem__content">
                  <h3 className="tpcartitem__title mb-15"><a href="shop-details-3.html">Fresh Milk</a></h3>
                  <ul>
                    <li><a href="shop-details-top.html">Exotic Fruits &amp; Veggies</a></li>
                    <li><a href="shop-details-3.html">Fresh Fruits</a></li>
                    <li><a href="shop-details-3.html">Fresh Vegetables</a></li>
                    <li><a href="shop-details-top.html">Herbs &amp; Seasonings</a></li>
                  </ul>
                  <span className="tpcartitem__all"><a href="shop-3.html">See All <i className="icon-chevron-right" /></a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* cart-area-end */}
    {/* product-area-start */}
    <section className="weekly-product-area whight-product pt-75 pb-75 fix">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="tpsection mb-20">
              <h4 className="tpsection__sub-title">~ Special Products ~</h4>
              <h4 className="tpsection__title">Weekly Food Offers</h4>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="tpnavtab__area pb-40">
              <nav>
                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                  <button className="nav-link active" id="nav-all-tab" data-bs-toggle="tab" data-bs-target="#nav-all" type="button" role="tab" aria-controls="nav-all" aria-selected="true">All Products</button>
                  <button className="nav-link" id="nav-meat-tab" data-bs-toggle="tab" data-bs-target="#nav-meat" type="button" role="tab" aria-controls="nav-meat" aria-selected="false">Fresh Meat</button>
                  <button className="nav-link" id="nav-vegetables-tab" data-bs-toggle="tab" data-bs-target="#nav-vegetables" type="button" role="tab" aria-controls="nav-vegetables" aria-selected="false">Fresh Vegetables</button>
                  <button className="nav-link" id="nav-snacks-tab" data-bs-toggle="tab" data-bs-target="#nav-snacks" type="button" role="tab" aria-controls="nav-snacks" aria-selected="false">Biscuits Snack</button>
                </div>
              </nav>
              <div className="tab-content" id="nav-tabContent">
                <div className="tab-pane fade show active" id="nav-all" role="tabpanel" aria-labelledby="nav-all-tab" tabIndex={0}>
                  <div className="tpproduct__arrow p-relative">
                    <div className="swiper-container tpproduct-active tpslider-bottom p-relative">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products29-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products30-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details.html">Fresh Meat</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products9-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products10-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details.html">Fresh Meat</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-4.html">Soda Sparkling Water Maker (Rose Gold)</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products13-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products35-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details.html">HOT - Lettuce Fresh Produce Fruit Vegetables</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products27-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products14-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-grid.html">Pure Irish Organic Beef Quarter Pounder Burgers</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products15-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products32-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Vagetables</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-3.html">Ginger Fresh, Whole, Organic - 250gram</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products12-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products28-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-grid.html">Laffy Taffy Laff Bites Gone Bananas - 4 Packs</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct-btn">
                      <div className="tpprduct-arrow tpproduct-btn__prv"><a href="#"><i className="icon-chevron-left" /></a></div>
                      <div className="tpprduct-arrow tpproduct-btn__nxt"><a href="#"><i className="icon-chevron-right" /></a></div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" id="nav-meat" role="tabpanel" aria-labelledby="nav-meat-tab" tabIndex={0}>
                  <div className="tpproduct__arrow p-relative">
                    <div className="swiper-container tpproduct-active tpslider-bottom p-relative">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products30-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products29-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details.html">Fresh Meat</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products10-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products9-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details.html">Fresh Meat</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-4.html">Soda Sparkling Water Maker (Rose Gold)</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products15-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products32-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-4.html">Soda Sparkling Water Maker (Rose Gold)</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products29-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products30-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details.html">Fresh Meat</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products9-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products10-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details.html">Fresh Meat</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-4.html">Soda Sparkling Water Maker (Rose Gold)</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products26-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products9-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>,
                                <a href="shop-details-3.html">Vagetables</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-3.html">Ginger Fresh, Whole, Organic - 250gram</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct-btn">
                      <div className="tpprduct-arrow tpproduct-btn__prv"><a href="#"><i className="icon-chevron-left" /></a></div>
                      <div className="tpprduct-arrow tpproduct-btn__nxt"><a href="#"><i className="icon-chevron-right" /></a></div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" id="nav-vegetables" role="tabpanel" aria-labelledby="nav-vegetables-tab" tabIndex={0}>
                  <div className="tpproduct__arrow p-relative">
                    <div className="swiper-container tpproduct-active tpslider-bottom p-relative">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products21-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products1-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>,
                                <a href="shop-details-3.html">Vagetables</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products22-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products11-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-4.html">Soda Sparkling Water Maker (Rose Gold)</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products4-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products23-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Vagetables</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details.html">HOT - Lettuce Fresh Produce Fruit Vegetables</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products27-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products14-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-grid.html">Pure Irish Organic Beef Quarter Pounder Burgers</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products16-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products11-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>,
                                <a href="shop-details-3.html">Vagetables</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-3.html">Ginger Fresh, Whole, Organic - 250gram</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products17-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products37-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-grid.html">Laffy Taffy Laff Bites Gone Bananas - 4 Packs</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct-btn">
                      <div className="tpprduct-arrow tpproduct-btn__prv"><a href="#"><i className="icon-chevron-left" /></a></div>
                      <div className="tpprduct-arrow tpproduct-btn__nxt"><a href="#"><i className="icon-chevron-right" /></a></div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" id="nav-snacks" role="tabpanel" aria-labelledby="nav-snacks-tab" tabIndex={0}>
                  <div className="tpproduct__arrow p-relative">
                    <div className="swiper-container tpproduct-active tpslider-bottom p-relative">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products21-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products1-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>,
                                <a href="shop-details-3.html">Vagetables</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products13-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products35-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details.html">HOT - Lettuce Fresh Produce Fruit Vegetables</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products27-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products14-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-grid.html">Pure Irish Organic Beef Quarter Pounder Burgers</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products15-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products32-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Vagetables</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-3.html">Ginger Fresh, Whole, Organic - 250gram</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products12-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products28-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-grid.html">Laffy Taffy Laff Bites Gone Bananas - 4 Packs</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="tpproduct p-relative">
                            <div className="tpproduct__thumb p-relative text-center">
                              <a href="#"><img src="assets/img/product/products17-min.jpg" alt /></a>
                              <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products37-min.jpg" alt /></a>
                              <div className="tpproduct__shopping">
                                <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                                <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                                <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                              </div>
                            </div>
                            <div className="tpproduct__content">
                              <span className="tpproduct__content-weight">
                                <a href="shop-details-3.html">Fresh Fruits</a>
                              </span>
                              <h4 className="tpproduct__title">
                                <a href="shop-details-grid.html">Laffy Taffy Laff Bites Gone Bananas - 4 Packs</a>
                              </h4>
                              <div className="tpproduct__rating mb-5">
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                                <a href="#"><i className="icon-star_outline1" /></a>
                              </div>
                              <div className="tpproduct__price">
                                <span>$56.00</span>
                                <del>$19.00</del>
                              </div>
                            </div>
                            <div className="tpproduct__hover-text">
                              <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                                <a className="tp-btn-2" href="cart.html">Add to cart</a>
                              </div>
                              <div className="tpproduct__descrip">
                                <ul>
                                  <li>Type: Organic</li>
                                  <li>MFG: August 4.2021</li>
                                  <li>LIFE: 60 days</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct-btn">
                      <div className="tpprduct-arrow tpproduct-btn__prv"><a href="#"><i className="icon-chevron-left" /></a></div>
                      <div className="tpprduct-arrow tpproduct-btn__nxt"><a href="#"><i className="icon-chevron-right" /></a></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="tpproduct__all-item text-center">
              <span>Discover thousands of other quality products. 
                <a href="shop-2.html">Shop All Products <i className="icon-chevrons-right" /></a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* product-area-end */}
    {/* banner-area-start */}
    <section className="banner-area pb-55">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-12">
            <div className="tpbanner__wraper mb-20">
              <div className="tpbanner__thumb">
                <a href="shop-3.html">
                  <div className="tpbanner__big-text tpbanner__big-bg" data-background="assets/img/banner/banner-12.jpg">
                    <div className="tpbanner__big-bg-content">
                      <span className="tpbanner__sub-title mb-20">Top offers</span>
                      <h4 className="tpbanner__title mb-15">pepper <br /> Weekend promo</h4>
                      <p>Natural, Rich in Nutrition</p>
                      <div className="tpbanner__btn">
                        <span className="whight-btn">Shop Now</span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row">
              <div className="col-lg-12 col-md-12">
                <div className="tpbanner__thumb mb-20">
                  <a href="shop-left-sidebar.html">
                    <div className="tpbanner__text tpbanner__bg3" data-background="assets/img/banner/banner-11.jpg">
                      <div className="tpbanner__bg__second-content">
                        <span className="tpbanner__sub-title mb-20">Top offers</span>
                        <h4 className="tpbanner__title mb-15">Weekend menu <br /> Biscuits Japanese</h4>
                        <p>Everything You Need</p>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="row gx-3">
              <div className="col-lg-6 col-md-6">
                <div className="tpbanner__thumb mb-20">
                  <a href="shop-right-sidebar.html">
                    <div className="tpbanner__text tpbanner__bg4" data-background="assets/img/banner/banner-10.jpg">
                      <h4 className="tpbanner__title mb-20">seafood <br /> Fresh &amp; Tasty</h4>
                      <p>Express Delivery</p>
                    </div>
                  </a>
                </div>
              </div>
              <div className="col-lg-6 col-md-6">
                <div className="tpbanner__thumb mb-20">
                  <a href="shop-right-sidebar.html">
                    <div className="tpbanner__text tpbanner__bg4" data-background="assets/img/banner/banner-13.jpg">
                      <h4 className="tpbanner__title mb-20">Fresh Meat <br /> Best For Family</h4>
                      <p>Only Sell Online</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* banner-area-end */}
    {/* product-area-start */}
    <section className="product-area whight-product green-product-border pb-50">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="tpsection mb-35">
              <h4 className="tpsection__sub-title">~ Best Products ~</h4>
              <h4 className="tpsection__title">This week’s highlights</h4>
              <p>The liber tempor cum soluta nobis eleifend option congue doming quod mazim.</p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-8 col-lg-12">
            <div className="tpproduct__arrow double-product p-relative mb-30">
              <div className="swiper-container tpproduct-active-5 tpslider-bottom p-relative">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <div className="tpproduct p-relative mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products21-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products1-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-50%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>,
                          <a href="shop-details-3.html">Vagetables</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="tpproduct p-relative">
                        <div className="tpproduct__thumb p-relative text-center">
                          <a href="#"><img src="assets/img/product/products30-min.jpg" alt /></a>
                          <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products29-min.jpg" alt /></a>
                          <div className="tpproduct__info bage">
                            <span className="tpproduct__info-discount bage__discount">-50%</span>
                            <span className="tpproduct__info-hot bage__hot">HOT</span>
                          </div>
                          <div className="tpproduct__shopping">
                            <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                            <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                            <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                          </div>
                        </div>
                        <div className="tpproduct__content">
                          <span className="tpproduct__content-weight">
                            <a href="shop-details.html">Fresh Meat</a>
                          </span>
                          <h4 className="tpproduct__title">
                            <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                          </h4>
                          <div className="tpproduct__rating mb-5">
                            <a href="#"><i className="icon-star_outline1" /></a>
                            <a href="#"><i className="icon-star_outline1" /></a>
                            <a href="#"><i className="icon-star_outline1" /></a>
                            <a href="#"><i className="icon-star_outline1" /></a>
                            <a href="#"><i className="icon-star_outline1" /></a>
                          </div>
                          <div className="tpproduct__price">
                            <span>$56.00</span>
                            <del>$19.00</del>
                          </div>
                        </div>
                        <div className="tpproduct__hover-text">
                          <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                            <a className="tp-btn-2" href="cart.html">Add to cart</a>
                          </div>
                          <div className="tpproduct__descrip">
                            <ul>
                              <li>Type: Organic</li>
                              <li>MFG: August 4.2021</li>
                              <li>LIFE: 60 days</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tpproduct p-relative mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products22-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products11-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-40%</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-4.html">Soda Sparkling Water Maker (Rose Gold)</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct p-relative">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products26-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products9-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-50%</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>,
                          <a href="shop-details-3.html">Vagetables</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-3.html">Ginger Fresh, Whole, Organic - 250gram</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tpproduct p-relative mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products4-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products23-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-10%</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Vagetables</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details.html">HOT - Lettuce Fresh Produce Fruit Vegetables</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct p-relative">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products17-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products37-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-40%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-grid.html">Laffy Taffy Laff Bites Gone Bananas - 4 Packs</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tpproduct p-relative mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products27-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products14-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-90%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-grid.html">Pure Irish Organic Beef Quarter Pounder Burgers</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct p-relative">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products35-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products23-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-10%</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Vagetables</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details.html">HOT - Lettuce Fresh Produce Fruit Vegetables</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tpproduct p-relative mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products16-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products11-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-50%</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>,
                          <a href="shop-details-3.html">Vagetables</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-3.html">Ginger Fresh, Whole, Organic - 250gram</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct p-relative">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products12-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products28-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-40%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-grid.html">Laffy Taffy Laff Bites Gone Bananas - 4 Packs</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tpproduct p-relative mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products17-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-grid.html"><img src="assets/img/product/products37-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-40%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-grid.html">Laffy Taffy Laff Bites Gone Bananas - 4 Packs</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="tpproduct p-relative">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products15-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products32-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-40%</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight">
                          <a href="shop-details-3.html">Fresh Fruits</a>
                        </span>
                        <h4 className="tpproduct__title">
                          <a href="shop-details-4.html">Soda Sparkling Water Maker (Rose Gold)</a>
                        </h4>
                        <div className="tpproduct__rating mb-5">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-lg-12">
            <div className="tpproduct__arrow double-product p-relative">
              <div className="swiper-container tpproduct-active-6 tpslider-bottom p-relative">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <div className="tpproduct green-border  p-relative tpprogress__hover mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products29-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products30-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-50%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight mb-10">
                          <a href="shop-details.html">Fresh Meat</a>
                        </span>
                        <h4 className="tpproduct__title tpproduct__big-title mb-25">
                          <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                        </h4>
                        <div className="tpproduct__rating mb-10">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price tpproduct__big-price mb-25">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                        <div className="deals-label">Harry Up! Offer end in:</div>
                        <div className="tpcoundown__countdown tpcoundown__themebg" data-countdown="2023/03/03" />
                        <div className="tpproduct__progress">
                          <div className="progress mb-5">
                            <div className="progress-bar w-25" role="progressbar" aria-label="Basic example" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                          <span>Sold: <b>16/60</b></span>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tpproduct green-border  p-relative tpprogress__hover mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products31-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details.html"><img src="assets/img/product/products32-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-50%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight mb-10">
                          <a href="shop-details.html">Fresh Meat</a>
                        </span>
                        <h4 className="tpproduct__title tpproduct__big-title mb-25">
                          <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                        </h4>
                        <div className="tpproduct__rating mb-10">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price tpproduct__big-price mb-25">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                        <div className="deals-label">Harry Up! Offer end in:</div>
                        <div className="tpcoundown__countdown tpcoundown__themebg" data-countdown="2023/03/03" />
                        <div className="tpproduct__progress">
                          <div className="progress mb-5">
                            <div className="progress-bar w-25" role="progressbar" aria-label="Basic example" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                          <span>Sold: <b>16/60</b></span>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tpproduct green-border  p-relative tpprogress__hover mb-30">
                      <div className="tpproduct__thumb p-relative text-center">
                        <a href="#"><img src="assets/img/product/products33-min.jpg" alt /></a>
                        <a className="tpproduct__thumb-img" href="shop-details-4.html"><img src="assets/img/product/products34-min.jpg" alt /></a>
                        <div className="tpproduct__info bage">
                          <span className="tpproduct__info-discount bage__discount">-50%</span>
                          <span className="tpproduct__info-hot bage__hot">HOT</span>
                        </div>
                        <div className="tpproduct__shopping">
                          <a className="tpproduct__shopping-wishlist" href="wishlist.html"><i className="icon-heart icons" /></a>
                          <a className="tpproduct__shopping-wishlist" href="#"><i className="icon-layers" /></a>
                          <a className="tpproduct__shopping-cart" href="#"><i className="icon-eye" /></a>
                        </div>
                      </div>
                      <div className="tpproduct__content">
                        <span className="tpproduct__content-weight mb-10">
                          <a href="shop-details.html">Fresh Meat</a>
                        </span>
                        <h4 className="tpproduct__title tpproduct__big-title mb-25">
                          <a href="shop-details-top-.html">Mangosteen Organic From VietNamese</a>
                        </h4>
                        <div className="tpproduct__rating mb-10">
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                          <a href="#"><i className="icon-star_outline1" /></a>
                        </div>
                        <div className="tpproduct__price tpproduct__big-price mb-25">
                          <span>$56.00</span>
                          <del>$19.00</del>
                        </div>
                        <div className="deals-label">Harry Up! Offer end in:</div>
                        <div className="tpcoundown__countdown tpcoundown__themebg" data-countdown="2023/03/03" />
                        <div className="tpproduct__progress">
                          <div className="progress mb-5">
                            <div className="progress-bar w-25" role="progressbar" aria-label="Basic example" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                          <span>Sold: <b>16/60</b></span>
                        </div>
                      </div>
                      <div className="tpproduct__hover-text">
                        <div className="tpproduct__hover-btn d-flex justify-content-center mb-10">
                          <a className="tp-btn-2" href="cart.html">Add to cart</a>
                        </div>
                        <div className="tpproduct__descrip">
                          <ul>
                            <li>Type: Organic</li>
                            <li>MFG: August 4.2021</li>
                            <li>LIFE: 60 days</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* product-area-end */}
    {/* product-coundown-area-start */}
    <section className="product-coundown-area tpcoundown__bg pb-25" data-background="assets/img/banner/coundpwn-bg-3.png">
      <div className="container custom-container">
        <div className="row">
          <div className="col-xl-6 col-lg-5 col-md-4" />
          <div className="col-xl-6 col-lg-7 col-md-8">
            <div className="tpcoundown p-relative">
              <div className="section__content mb-35">
                <span className="section__sub-title mb-10">~ Deals Of The Day ~</span>
                <h2 className="section__title mb-25">Premium Drinks <br /> Fresh Farm Product</h2>
                <p>The liber tempor cum soluta nobis eleifend option congue <br />
                  doming quod mazim placerat facere possum assam going through.</p>
              </div>
              <div className="tpcoundown__count">
                <h4 className="tpcoundown__count-title">hurry up! Offer End In:</h4>
                <div className="tpcoundown__countdown" data-countdown="2023/03/03" />
                <div className="tpcoundown__btn mt-50">
                  <a className="whight-btn" href="shop-details.html">Shop Now</a>
                  <a className="whight-btn border-btn ml-15" href="shop-3.html">View Menu</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* product-coundown-area-end */}
    {/* testimonial-area-start */}
    <section className="testimonial-area tptestimonial__bg pt-115 pb-120 p-relative" data-background="assets/img/testimonial/testimonial-bg-1.jpg">
      <div className="container">
        <div className="testimonial__shape p-relative d-none d-md-block">
          <img src="assets/img/shape/tree-leaf-4.svg" alt className="testimonial__shape-one" />
          <img src="assets/img/shape/tree-leaf-5.svg" alt className="testimonial__shape-two" />
          <img src="assets/img/shape/tree-leaf-6.png" alt className="testimonial__shape-three" />
        </div>
        <div className="swiper-container tptestimonial-active2 p-relative">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="row justify-content-center p-relative">
                <div className="col-md-12">
                  <div className="tptestimonial__item text-center ">
                    <div className="tptestimonial__avata mb-25">
                      <img src="assets/img/testimonial/test-avata-1.png" alt />
                    </div>
                    <div className="tptestimonial__content tptestimonial__content2">
                      <p>" I think Hub is the best theme I ever seen this year. Amazing <br /> design, easy to customize and a design quality superlative <br /> account on its cloud platform for the optimized performance. "
                      </p>
                      <div className="tptestimonial__rating mb-5">
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                      </div>
                      <h4 className="tptestimonial__title">Algistino Lionel</h4>
                      <span className="tptestimonial__avata-position">Web Designer at Blueskytechco</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="row justify-content-center p-relative">
                <div className="col-md-12">
                  <div className="tptestimonial__item text-center ">
                    <div className="tptestimonial__avata mb-25">
                      <img src="assets/img/testimonial/test-avata-2.png" alt />
                    </div>
                    <div className="tptestimonial__content tptestimonial__content2">
                      <p>" Thanks guys, keep up the good work! Great job, I will <br />
                        definitely be ordering again! Thanks guys, keep up the good <br /> work! Garden was worth a fortune to my company. " 
                      </p>
                      <div className="tptestimonial__rating mb-5">
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                      </div>
                      <h4 className="tptestimonial__title">Jackson Roben</h4>
                      <span className="tptestimonial__avata-position">Web Designer at Blueskytechco</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="row justify-content-center p-relative">
                <div className="col-md-12">
                  <div className="tptestimonial__item text-center ">
                    <div className="tptestimonial__avata mb-25">
                      <img src="assets/img/testimonial/test-avata-3.png" alt />
                    </div>
                    <div className="tptestimonial__content tptestimonial__content2">
                      <p>" Love the easy and beautiful designed page builder <br />
                        and the documentation. All in one landing and startup <br /> solutions endless use-cases that make it highly. " 
                      </p>
                      <div className="tptestimonial__rating mb-5">
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                        <a href="#"><i className="icon-star_outline1" /></a>
                      </div>
                      <h4 className="tptestimonial__title">Lionel</h4>
                      <span className="tptestimonial__avata-position">Web Designer at Blueskytechco</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="tptestimonial-arrow d-none d-md-block">
        <button className="testi-arrow tptestimonial__prv">
          <i className="icon-chevron-left" />
        </button>
        <button className="testi-arrow tptestimonial__nxt">
          <i className="icon-chevron-right" />
        </button>
      </div>
    </section>
    {/* testimonial-area-end */}
    {/* instagram-area-start */}
    <section className="instagram-area grey-bg pt-70 pb-80">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="tpsection mb-35">
              <h4 className="tpsection__title">@Orfarm</h4>
              <p>Tag <a href="index.html">@orfarm</a> in your Instagram photos for a chance to be featured here. <br /> Find more inspiration on our Instagram.</p>
            </div>
          </div>
        </div>
        <div className="swiper-container tpinsta-active">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="tpinsta__item p-relative fix">
                <a href="#"><img src="assets/img/insta/insta-1.jpg" alt="thumb-img" /></a>
                <a className="tpinsta__links popup-image" href="assets/img/insta/insta-1.jpg"><i className="fab fa-instagram" /></a>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpinsta__item p-relative fix">
                <a href="#"><img src="assets/img/insta/insta-2.jpg" alt="thumb-img" /></a>
                <a className="tpinsta__links popup-image" href="assets/img/insta/insta-2.jpg"><i className="fab fa-instagram" /></a>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpinsta__item p-relative fix">
                <a href="#"><img src="assets/img/insta/insta-3.jpg" alt="thumb-img" /></a>
                <a className="tpinsta__links popup-image" href="assets/img/insta/insta-3.jpg"><i className="fab fa-instagram" /></a>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpinsta__item p-relative fix">
                <a href="#"><img src="assets/img/insta/insta-4.jpg" alt="thumb-img" /></a>
                <a className="tpinsta__links popup-image" href="assets/img/insta/insta-4.jpg"><i className="fab fa-instagram" /></a>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpinsta__item p-relative fix">
                <a href="#"><img src="assets/img/insta/insta-5.jpg" alt="thumb-img" /></a>
                <a className="tpinsta__links popup-image" href="assets/img/insta/insta-5.jpg"><i className="fab fa-instagram" /></a>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="tpinsta__item p-relative fix">
                <a href="#"><img src="assets/img/insta/insta-6.jpg" alt="thumb-img" /></a>
                <a className="tpinsta__links popup-image" href="assets/img/insta/insta-6.jpg"><i className="fab fa-instagram" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* instagram-area-end */}
    {/* subscribe-area-start */}
    <div className="subscribe-area grey-bg">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xxl-8 col-xl-10 col-lg-12 col-sm-12">
            <div className="tpsubscribe__item">
              <div className="row">
                <div className="col-lg-6 col-md-12">
                  <div className="tpsubscribe__content">
                    <p>Subscribe to the Orfarm mailing list to receive updates <br />
                      on new arrivals &amp; other information.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12">
                  <div className="tpsubscribe__form p-relative">
                    <form action="#">
                      <span><i><img src="assets/img/shape/message-1.svg" alt /></i></span>
                      <input type="email" placeholder="Your email address..." />
                      <button className="tpsubscribe__form-btn">Subscribe</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* subscribe-are-end */}
  </main>
  {/* footer-area-start */}
  <footer>
    <div className="tpfooter__area tpfooter__border theme-bg-2">
      <div className="tpfooter__top pt-140 pb-15">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="tpfooter__widget footer-2-col-1 mb-50">
                <h4 className="tpfooter__widget-title">Looking For Store?</h4>
                <p>
                  78 St. Vicent Place, Glasgow, Greater Newyork
                  NH4014, UK.
                </p>
                <div className="tpfooter__widget-social mt-45">
                  <span className="tpfooter__widget-social-title mb-5">Download App:</span>
                  <a href="#"><img src="assets/img/shape/download-app.png" alt /></a>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="tpfooter__widget footer-2-col-2 mb-50">
                <h4 className="tpfooter__widget-title">Need Help?</h4>
                <p>Got Question?</p>
                <a className="tpfooter__phone-num" href="tel:+88-1990-6886">+88-1990-6886</a>
                <div className="tpfooter__widget-time-info mt-35">
                  <span>Monday – Friday: <b>8:10 AM – 6:10 PM</b></span>
                  <span>Saturday: <b>10:10 AM – 06:10 PM</b></span>
                  <span>Sunday: <b>Close</b></span>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-4 col-md-4 col-sm-4">
              <div className="tpfooter__widget footer-2-col-3 mb-50">
                <h4 className="tpfooter__widget-title">Infomation</h4>
                <div className="tpfooter__widget-links">
                  <ul>
                    <li><a href="#">Blog Us</a></li>
                    <li><a href="about.html">About us</a></li>
                    <li><a href="#">Secure Shopping</a></li>
                    <li><a href="#">Delivery Information</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">FeedBack</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-4">
              <div className="tpfooter__widget footer-2-col-3 mb-50">
                <h4 className="tpfooter__widget-title">Quick Links</h4>
                <div className="tpfooter__widget-links">
                  <ul>
                    <li><a href="#">Store Location</a></li>
                    <li><a href="#">My Account</a></li>
                    <li><a href="#">Orders Tracking</a></li>
                    <li><a href="faq.html">FAQs</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-4 col-md-4 col-sm-4">
              <div className="tpfooter__widget footer-2-col-3 mb-50">
                <h4 className="tpfooter__widget-title">My Account</h4>
                <div className="tpfooter__widget-links">
                  <ul>
                    <li><a href="#">Product Support</a></li>
                    <li><a href="#">Checkout</a></li>
                    <li><a href="#">Shopping Cart</a></li>
                    <li><a href="#">Wishlist</a></li>
                    <li><a href="#">Custom Link</a></li>
                    <li><a href="#">Redeem Voucher</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="tpfooter___bottom pt-40 pb-40">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12">
              <div className="tpfooter__copyright text-center">
                <div className="tpfooter__payment mb-15">
                  <a href="#"><img src="assets/img/shape/payment.png" alt /></a>
                </div>
                <span className="tpfooter__copyright-text">Copyright © <a href="#">ORFARM</a> all rights reserved. Powered by <a href="#">ThemePure</a>.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
  {/* footer-area-end */}
  {/* JS here */}
</div>    
    </>
  )
}

export default Home_1