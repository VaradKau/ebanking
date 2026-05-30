import "./CoreBanking.css";

function CoreBanking() {
  return (
    <section className="core-banking">

      <div className="cb7-watermark">
        CB7
      </div>

      <div className="container core-grid">

        <div className="core-left">

          <h2>
            A complete cloud-based
            <br />
            core banking.
          </h2>

          <p>
            Faster time to market with our cloud-based
            core banking services
          </p>

          <button className="primary-btn">
            REQUEST DEMO
          </button>

          <a href="/" className="learn-link">
            LEARN MORE →
          </a>

        </div>

        <div className="core-right">

          <div className="dashboard-glow"></div>

          <img
            src="/images/dashboard.png"
            alt="Dashboard"
            className="dashboard-image"
          />

          <div className="dashboard-frame"></div>

        </div>

      </div>

    </section>
  );
}

export default CoreBanking;