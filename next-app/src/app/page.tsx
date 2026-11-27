
import Link from "next/link";

export default function Home() {
  return (
    <main>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <span className="hero-tag">
                NEW COLLECTION 2026
              </span>

              <h1>
                Discover Your
                <span> Perfect Style</span>
              </h1>

              <p>
                Find the latest electronics, accessories and
                lifestyle products at amazing prices.
              </p>

              <Link href="/product" className="btn shop-btn">
                Shop Now →
              </Link>
            </div>

            <div className="col-md-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700"
                alt="Electronic products"
                className="hero-image"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container py-5">

        <div className="section-heading">
          <h2>Shop By Category</h2>
          <p>Explore our popular categories</p>
        </div>

        <div className="row g-4">

          <div className="col-md-3 col-6">
            <Link href="/product" className="category-card">
              <div className="category-icon">📱</div>
              <h5>Mobiles</h5>
            </Link>
          </div>

          <div className="col-md-3 col-6">
            <Link href="/product" className="category-card">
              <div className="category-icon">💻</div>
              <h5>Laptops</h5>
            </Link>
          </div>

          <div className="col-md-3 col-6">
            <Link href="/product" className="category-card">
              <div className="category-icon">🎧</div>
              <h5>Accessories</h5>
            </Link>
          </div>

          <div className="col-md-3 col-6">
            <Link href="/product" className="category-card">
              <div className="category-icon">⌚</div>
              <h5>Smart Watches</h5>
            </Link>
          </div>

        </div>
      </section>

      {/* Special Offer */}
      <section className="container py-4">
        <div className="offer-section">
          <span>LIMITED TIME OFFER</span>
          <h2>Up to 40% OFF</h2>
          <p>Grab your favourite products before the offer ends.</p>

          <Link href="/product" className="btn offer-btn">
            Explore Deals
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container py-5">

        <div className="section-heading">
          <h2>Why Choose Us?</h2>
          <p>Shopping made simple and comfortable</p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="feature-card">
              <h2>🚚</h2>
              <h5>Free Delivery</h5>
              <p>Enjoy free delivery on selected orders.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h2>🔒</h2>
              <h5>Secure Payment</h5>
              <p>Shop with confidence using secure payments.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h2>⭐</h2>
              <h5>Quality Products</h5>
              <p>Discover quality products at great prices.</p>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
