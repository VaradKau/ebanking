import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow"></div>

      <div className="container hero-grid">
        <div className="hero-left">
          <h1>
            The new foundation
            <br />
            of modern banking
          </h1>

          <p>
            We drive innovation and growth, provide seamless customer
            experience and operational excellence
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              REQUEST DEMO
            </button>

            <button className="contact-btn">
              CONTACT US
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="/images/hero-women.png"
            alt="Banking Hero"
            className="hero-main-image"
          />

          <div className="activity-card">
            <h4>Recent Activity</h4>
            <p>To Jin - Work</p>
            <span>-$59</span>
          </div>

          <div className="balance-card">
            <h4>Toni Kroos</h4>
            <p>Total Balance</p>

            <h2>$42,295.00 USD</h2>
          </div>
        </div>
      </div>

      <div className="trusted">
        <p>Trusted By:</p>

        <div className="trusted-logos">
          <span>SHELLS</span>
          <span>SmartFinder</span>
          <span>Zoomerr</span>
          <span>ArtVenue</span>
          <span>Kontrastr</span>
          <span>WavesMarathon</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;