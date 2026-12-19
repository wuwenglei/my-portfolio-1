import ProjectFigure from "./ProjectFigure";

export default function Publication() {
  return (
    <article className="study" id="publication">
      <ProjectFigure
        src="/images/projects/imbalanced-learning-regression/distribution-demo.png"
        width={1144}
        height={480}
        alt="The web app overlays the distribution of values before and after resampling."
        sizes="(max-width: 720px) 90vw, 300px"
      />
      <div>
        <h3>Imbalanced<wbr />Learning<wbr />Regression</h3>
        <p className="byline">
          Wenglei Wu, Nicholas Kunz and Paula Branco · ECML PKDD 2022
        </p>
        <p>
          Our package changes how often a model sees rare examples during
          training. I implemented four of the eight resampling methods and
          built a web app to compare them without writing code.
        </p>
        <div className="links">
          <a
            href="https://doi.org/10.1007/978-3-031-26422-1_48"
            aria-label="Paper, ImbalancedLearningRegression - A Python Package to Tackle the Imbalanced Regression Problem"
          >Paper</a>
          <a href="https://www.imbalanced-learning-regression.com/">Try the web app</a>
          <a href="https://github.com/paobranco/ImbalancedLearningRegression" aria-label="Code for ImbalancedLearningRegression">Code</a>
          <a href="https://imbalancedlearningregression.readthedocs.io/en/latest/">Documentation</a>
        </div>
      </div>
    </article>
  );
}
