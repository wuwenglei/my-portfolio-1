import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

const paper = "https://doi.org/10.1007/978-3-031-26422-1_48";

export default function Publication() {
  return (
    <section id="publication" className="section split" aria-labelledby="paper-heading">
      <h2 id="paper-heading">Publication</h2>
      <article className="paper">
        <p className="eyebrow">ECML PKDD 2022</p>
        <h3>
          <a href={paper}>
            ImbalancedLearningRegression - A Python Package to Tackle the
            Imbalanced Regression Problem
          </a>
        </h3>
        <p><strong>Wenglei Wu</strong>, Nicholas Kunz, Paula Branco</p>
        <p>
          We developed a Python package for regression problems where the
          values of greatest interest are rare. I implemented four of its
          eight resampling methods and later built a web app for people
          to compare the methods without writing code.
        </p>
        <div className="links">
          <a href={paper}>Paper <ArrowUpRightIcon /></a>
          <a href="https://github.com/paobranco/ImbalancedLearningRegression">
            Code <ArrowUpRightIcon />
          </a>
          <a href="https://imbalancedlearningregression.readthedocs.io/en/latest/">
            Documentation <ArrowUpRightIcon />
          </a>
          <a href="https://imbalanced-learning-regression.com">Web app <ArrowUpRightIcon /></a>
        </div>
      </article>
    </section>
  );
}
