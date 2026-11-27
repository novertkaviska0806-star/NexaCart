
import './Home.css';

function Home() {
  return (
    <div className="home">

      <section className="hero">

    
        <div className="hero-content">

          <h1>
            Discover Your
            <span> Perfect Style</span>
          </h1>

          <p>
            Discover the latest fashion trends.
            Explore premium clothing and create
            your own unique style with NexaCart.
          </p>

          <button className="shop-btn">
            Shop Now →
          </button>

        </div>

        
        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
            alt="NexaCart Fashion Collection"
          />

        </div>

      </section>

    </div>
  );
}

export default Home;
