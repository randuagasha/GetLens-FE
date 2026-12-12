import { rentalSteps } from "@/data/customer-home";

export default function HowItWorks() {
  return (
    <section className="customer-process" id="how-it-works" aria-labelledby="customer-process-title">
      <div className="customer-shell customer-process__layout">
        <header className="customer-process__heading" data-section-reveal>
          <p className="customer-kicker">From idea to pickup</p>
          <h2 id="customer-process-title">A simple way <em>forward.</em></h2>
          <p>Know what comes next before the shoot day arrives.</p>
        </header>
        <div className="customer-process__steps-wrap">
          <span className="customer-process__line" aria-hidden="true"><span className="customer-process__progress" /></span>
          <div className="customer-process__steps" data-reveal-group>
            {rentalSteps.map((step) => <article className="customer-step" key={step.number}>
              <span className="customer-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
