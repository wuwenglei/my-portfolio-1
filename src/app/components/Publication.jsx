import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ProjectFigure from "./ProjectFigure";

const doi = "https://doi.org/10.1007/978-3-031-26422-1_48";

export default function Publication() {
  return (
    <section id="publication" aria-labelledby="paper-title" className="publication">
      <div className="wrap paper">
        <div>
          <div className="venue"><h2>Publication</h2><span>ECML PKDD 2022</span></div>
          <h3 id="paper-title">
            <a href={doi}>
              <span>Imbalanced<wbr />Learning<wbr />Regression</span>{" "}
              <span>A Python Package to Tackle the Imbalanced Regression Problem</span>
            </a>
          </h3>
          <p className="authors"><strong>Wenglei Wu</strong>, Nicholas Kunz, Paula Branco</p>
          <div className="resources">
            <a href={doi}>Paper <ArrowUpRightIcon aria-hidden="true" /></a>
            <a href="https://www.imbalanced-learning-regression.com/">Web app <ArrowUpRightIcon aria-hidden="true" /></a>
            <a href="https://github.com/paobranco/ImbalancedLearningRegression" aria-label="Code for ImbalancedLearningRegression">Code <ArrowUpRightIcon aria-hidden="true" /></a>
            <a href="https://imbalancedlearningregression.readthedocs.io/en/latest/">Docs <ArrowUpRightIcon aria-hidden="true" /></a>
          </div>
        </div>
        <ProjectFigure
          src="/images/projects/imbalanced-learning-regression/distribution-demo.png"
          width={1144}
          height={480}
          alt="ImbalancedLearningRegression web app — raw and resampled density"
          sizes="(max-width: 780px) 92vw, 465px"
        />
      </div>
    </section>
  );
}
