export default function Profile() {
  return (
    <>
      <header className="post-header" id="about">
        <h1 className="post-title"><span className="font-weight-bold">Wenglei</span> Wu</h1>
        <p className="desc">You can also call me Wen.</p>
      </header>
      <div className="clearfix bio">
        <p>
          I’m pursuing a{" "}
          <a href="https://www.ri.cmu.edu/education/graduate/msr/">Master of Science in Robotics</a>{" "}
          at Carnegie Mellon University, where I’m advised by{" "}
          <a href="https://www.cs.cmu.edu/~ftorre/">Prof. Fernando De la Torre</a>{" "}
          in the <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab</a>.
        </p>
        <p>
          My research spans 3D computer vision and robot learning. I study how to reconstruct
          and predict human motion, especially when people interact with objects. I’m also
          interested in how robots can learn from human behavior to help with everyday tasks.
        </p>
        <p>
          I earned my Honours BSc in Computer Science from the{" "}
          <a href="https://www.uottawa.ca/en">University of Ottawa</a>, where I was fortunate
          to work with <a href="https://paobranco.github.io/">Prof. Paula Branco</a>{" "}
          on machine learning for imbalanced data.
        </p>
      </div>
    </>
  );
}
