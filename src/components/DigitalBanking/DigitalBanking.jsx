import "./DigitalBanking.css";

export default function DigitalBanking() {
  return (
    <section className="digital">

      <div className="container">

        <div className="digital-top">

          <div>
            <h2>
              Digital banking
              out-of-the-box
            </h2>

            <button className="primary-btn">
              REQUEST DEMO
            </button>
          </div>

          <img
            src="/images/phone1.png"
            alt=""
            className="phone"
          />

          <div>
            <h3>
              Fully compliant with
              regulatory requirement
            </h3>

            <ul>
              <li>Pre-integrated Security</li>
              <li>Regulatory Compliance</li>
              <li>Digitally Connected Core</li>
            </ul>
          </div>

        </div>

        <div className="digital-bottom">

          <div>
            <h3>No legacy IT systems</h3>

            <ul>
              <li>Adaptive APIs</li>
              <li>Ambient User Experience</li>
              <li>Cloud-native Architecture</li>
            </ul>
          </div>

          <img
            src="/images/phone2.png"
            alt=""
            className="phone"
          />

        </div>

      </div>

    </section>
  );
}