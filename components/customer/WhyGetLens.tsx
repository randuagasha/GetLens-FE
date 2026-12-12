import { getLensReasons } from "@/data/customer-home";

export default function WhyGetLens() {
  return (
    <section className="customer-reasons customer-shell" aria-labelledby="customer-reasons-title">
      <header className="customer-reasons__intro" data-section-reveal>
        <p className="customer-kicker">A little less friction</p>
        <h2 id="customer-reasons-title">Make room for the <em>making.</em></h2>
        <p>GetLens brings the kit and the rental steps into one place, so you can spend more time thinking about the frame.</p>
      </header>
      <ol className="customer-reasons__list" data-reveal-group>
        {getLensReasons.map((reason) => <li key={reason.number}>
          <span className="customer-reasons__number">{reason.number}</span>
          <h3>{reason.title}</h3>
          <p>{reason.description}</p>
        </li>)}
      </ol>
    </section>
  );
}
