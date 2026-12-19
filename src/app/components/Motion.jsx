import { ChevronDownIcon } from "@heroicons/react/24/outline";

function WristErrors() {
  return (
    <figure className="errors">
      <figcaption>Mean wrist error at first contact</figcaption>
      {[
        ["Motion only", 14.58],
        ["+ Object center", 10.22],
        ["+ Object geometry", 9.71],
      ].map(([input, cm]) => (
        <div className="measurement" key={input}>
          <span>{input}</span>
          <span className="bar" aria-hidden="true" style={{ width: `${(cm / 15) * 100}%` }} />
          <span>{cm.toFixed(2)} cm</span>
        </div>
      ))}
    </figure>
  );
}

export default function Motion() {
  return (
    <article id="motion" className="study">
      <WristErrors />
      <div>
        <h3>Predicting a reach in 3D</h3>
        <p className="byline">Learning for 3D Vision · Carnegie Mellon University</p>
        <p>
          I used ten frames of a person reaching for an object to predict
          where their wrist would be at first contact. Knowing the object’s
          center was nearly as helpful as knowing its full 3D shape.
        </p>
        <details>
          <summary>How I tested this <ChevronDownIcon aria-hidden="true" /></summary>
          <p>
            I trained models on the GRAB motion capture dataset and tested
            them on 136 recordings of a person excluded from training. Each
            value is the mean across three training runs. The object’s center
            alone accounted for 89.5% of the reduction in wrist error.
          </p>
          <p>
            In a separate experiment on the validation set, I predicted the
            path of the wrist over half a second. Predicting joint positions
            directly was more accurate than predicting and decoding motion codes.
          </p>
        </details>
      </div>
    </article>
  );
}
