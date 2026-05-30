import "./Insights.css";

export default function Insights() {
  return (
    <section className="insights">

      <div className="container insights-grid">

        <div>
          <h2>
            Get yourself up-to-speed on all
            the things happening in fintech
          </h2>

          <button className="outline-btn">
            INSIGHTS
          </button>
        </div>

        <div className="cards">

          {[1,2,3].map((item)=>(
            <div className="insight-card" key={item}>
              <span>GETTING STARTED</span>

              <h3>
                How to transition
                from a traditional
                to a digital bank
              </h3>

              <button>
                READ MORE
              </button>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}