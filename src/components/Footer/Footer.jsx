import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-cta">

          <div>
            <h2>
              Take the full advantage
              of going paper-less now.
            </h2>

            <p>
              Improve client experience and automate procedures.
            </p>
          </div>

          <div className="footer-buttons">
            <button className="outline-btn">
              CONTACT US
            </button>

            <button className="primary-btn">
              REQUEST DEMO
            </button>
          </div>

        </div>

        <div className="footer-main">

          <div className="footer-logo">
            N7
          </div>

          <div>
            <h4>London</h4>
            <p>United Kingdom</p>
          </div>

          <div>
            <h4>Dubai</h4>
            <p>United Arab Emirates</p>
          </div>

          <div>
            <h4>India</h4>
            <p>Pune, Maharashtra</p>
          </div>

        </div>

      </div>

    </footer>
  );
}