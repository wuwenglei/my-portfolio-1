import { PlusIcon } from "@heroicons/react/24/outline";

const errors = [
  ["Motion only", 14.58],
  ["+ Object center", 10.22],
  ["+ Object geometry", 9.71],
];

export default function Motion() {
  return (
    <details className="course-project" id="motion">
      <summary>
        <span>Object-conditioned human motion forecasting</span>
        <span>Learning for 3D Vision</span>
        <PlusIcon aria-hidden="true" />
      </summary>
      <figure className="errors">
        <figcaption>
          <strong>Mean wrist error at first contact</strong>
          <span>GRAB · 136 recordings from one held-out participant · 3 training seeds</span>
        </figcaption>
        {errors.map(([input, cm]) => (
          <div className="measurement" key={input}>
            <span>{input}</span>
            <span className="bar" aria-hidden="true" style={{ width: `${(cm / 15) * 100}%` }} />
            <span>{cm.toFixed(2)} cm</span>
          </div>
        ))}
        <p>Object center alone · 89.5% of the reduction in wrist error</p>
      </figure>
    </details>
  );
}
