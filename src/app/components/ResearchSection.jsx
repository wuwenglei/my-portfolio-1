import Study from "./Study";

export default function ResearchSection() {
  return (
    <section className="section" id="research" aria-labelledby="research-heading">
      <h2 id="research-heading">Selected research</h2>
      <div className="studies">
        <Study
          id="motion"
          title="Human motion forecasting"
          context="Learning for 3D Vision · CMU · 2026"
          summary="I found that an object’s center alone was nearly as useful as its full 3D shape for predicting wrist position at first contact."
        >
          <p>
            I built a forecasting pipeline using the GRAB motion capture
            dataset. Given ten frames of a person reaching for an object,
            I predicted where their wrist would be when their hand first
            touched it.
          </p>
          <p>
            I compared three inputs on 136 recordings of a participant
            excluded from training. Each value averages three training runs.
          </p>
          <figure className="results">
            <figcaption>Mean wrist error at first contact</figcaption>
            {[
              ["Motion only", 14.58],
              ["+ Object center", 10.22],
              ["+ Object geometry", 9.71],
            ].map(([label, error]) => (
              <div key={label}>
                <span>{label}</span>
                <i aria-hidden="true" style={{ width: `${(error / 15) * 100}%` }} />
                <strong>{error.toFixed(2)} cm</strong>
              </div>
            ))}
          </figure>
          <p>
            The object’s center accounted for 89.5% of the reduction in
            wrist error. In a separate test on the validation set, I found
            that predicting 3D joint positions directly gave more accurate
            wrist trajectories than predicting and decoding motion codes.
          </p>
        </Study>
        <Study
          id="safety"
          title="Robot manipulation safety"
          context="Human Sensing Lab · CMU · Ongoing"
          summary="I built tests in simulation to measure how often a robot completes a task and how often it hits a moving obstacle."
        >
          <p>
            I evaluate vision-language-action models, which use camera
            images and language instructions to control a robot arm.
            In a pick-and-place task, I check whether the object reaches
            its destination and whether a collision occurs along the way.
          </p>
          <p>
            In some trials, the robot placed the object correctly despite
            a collision. When I evaluate an updated model, I also repeat
            the task with a clear path to check for any loss in performance.
          </p>
        </Study>
        <Study
          id="avatars"
          title="3D human reconstruction"
          context="Human Sensing Lab · CMU · 2025-2026"
          summary="I aligned body and hand motion captured by a single camera to animate 3D avatars, then smoothed the motion to reduce jitter."
        >
          <p>
            Our team built a system for creating avatars from a single
            camera. I integrated CameraHMR’s body estimates and Hamba’s
            hand estimates into a shared SMPL-X model.
          </p>
          <p>
            The two models used different camera parameters and coordinate
            systems. I reconciled their estimates and adjusted shoulder and
            elbow rotations so each hand met the arm at the wrist.
          </p>
          <p>
            I smoothed joint rotations and camera motion across frames to
            reduce jitter. When a hand briefly disappeared, I interpolated
            its pose between the surrounding frames.
          </p>
        </Study>
      </div>
    </section>
  );
}
