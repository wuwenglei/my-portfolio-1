export default function Profile() {
  return (
    <>
      <header className="post-header" id="about">
        <h1 className="post-title"><span className="font-weight-bold">Wenglei</span> Wu</h1>
        <p className="desc">You can also call me Wen.</p>
      </header>
      <div className="clearfix bio">
        <p>
          I’m currently pursuing a{" "}
          <a href="https://www.ri.cmu.edu/education/graduate/msr/">Master of Science in Robotics</a>{" "}
          at Carnegie Mellon University, advised by{" "}
          <a href="https://www.cs.cmu.edu/~ftorre/">Prof. Fernando De la Torre</a>{" "}
          in the <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab</a>.
        </p>
        <p>
          B.Sc. in Computer Science, <a href="https://www.uottawa.ca/en">University of Ottawa</a>
          <span className="separator"> · </span>
          Research advisor <a href="https://paobranco.github.io/">Prof. Paula Branco</a>
        </p>
        <p className="interests">
          <strong>Research interests</strong>{" "}
          3D computer vision, human-object interaction, and robot learning
        </p>
      </div>
    </>
  );
}
