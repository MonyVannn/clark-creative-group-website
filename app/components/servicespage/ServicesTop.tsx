import TransitionLink from "../v2/TransitionLink";
import RectangleSketch from "../ui/RectangleSketch";
import "./services.css";

/**
 * The top of Services (Roger's notes, Dec 22, 2026): one statement and one button, then straight
 * into the cards. The statement is his two sentences from Dec 21 and is the page's one h1.
 */
export default function ServicesTop() {
  return (
    <section className="relative w-full px-6 pt-14 pb-10 md:px-12 md:pt-20 md:pb-14 lg:px-16">
      <div className="ccg2 mx-auto w-full max-w-7xl">
        <div className="svc-top">
        <RectangleSketch className="svc-hatch" />
        <p className="svc-eye">Services</p>
        <div className="svc-toprow">
          <h1>
            Our work runs across three disciplines.{" "}
            <span>You can engage us for one or bring us in where they overlap.</span>
          </h1>
          <TransitionLink href="/contact" className="svc-cta">
            Talk to us
          </TransitionLink>
        </div>
        </div>
      </div>
    </section>
  );
}
