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
          summary="How much does knowing the target object help predict where a person’s hand will be at first contact?"
        >
          <p>
            Given ten frames of motion from the GRAB dataset, I predicted
            the position of the wrist when the hand first touched an object.
            I tested how the prediction changed when the model also knew
            the object’s position or its full 3D geometry.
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
            For a participant excluded from training, object position alone
            explained 89.5% of the reduction in error. Can a model that
            predicts a reach this way also tell whether the person intends
            to drink from a cup or pass it to someone?
          </p>
        </Study>
        <Study
          id="safety"
          title="Robot manipulation safety"
          context="Human Sensing Lab · CMU · Ongoing"
          summary="A robot can finish a task even if it collides with something along the way. How can we test for that?"
        >
          <p>
            Imagine a robot moving a bottle to a shelf as someone reaches
            across its path. Checking whether the bottle arrived tells us
            very little about the motion that got it there.
          </p>
          <p>
            I study how vision-language-action policies respond to moving
            obstacles in simulation. I track contact during the motion
            separately from task completion and investigate how to use
            these cases to improve a policy.
          </p>
          <p>
            An important part of the evaluation is checking that the robot
            can still complete the original task when the path is clear.
          </p>
        </Study>
        <Study
          id="avatars"
          title="3D human reconstruction"
          context="Human Sensing Lab · CMU · 2025-2026"
          summary="How can we reconstruct a person’s body and hands from a single camera and animate the resulting avatar?"
        >
          <p>
            Body and hand models estimate poses in different coordinate
            systems. Combining their outputs directly can make the wrist
            appear disconnected from the arm.
          </p>
          <p>
            I combined body estimates from CameraHMR and hand estimates
            from Hamba in a shared SMPL-X model. I aligned the camera
            parameters and adjusted the shoulders and elbows to bring the
            wrists into alignment.
          </p>
          <p>
            To reduce jitter, I smoothed rotations and camera parameters
            over time and interpolated hand poses when a hand briefly
            disappeared from view.
          </p>
        </Study>
      </div>
    </section>
  );
}
