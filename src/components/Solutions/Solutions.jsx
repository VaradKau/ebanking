import "./Solutions.css";
import { solutions } from "../../data/solutions";

export default function Solutions() {
  return (
    <section className="solutions">
      <div className="container solutions-grid">

        <div className="solutions-left">
          <h2>
            All of our solutions are
            tailor-made to your needs
          </h2>

          <button className="outline-btn">
            REQUEST DEMO
          </button>
        </div>

        <div className="solutions-right">
          {solutions.map((item, index) => (
            <div className="solution-card" key={index}>
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <a href="/">
                LEARN MORE →
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}