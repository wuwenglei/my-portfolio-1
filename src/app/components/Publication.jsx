import ProjectFigure from "./ProjectFigure";

const doi = "https://doi.org/10.1007/978-3-031-26422-1_48";
const links = {
  Paper: doi,
  "Web app": "https://www.imbalanced-learning-regression.com/",
  Code: "https://github.com/paobranco/ImbalancedLearningRegression",
  Docs: "https://imbalancedlearningregression.readthedocs.io/en/latest/",
};

// al-folio's selected_papers and bib layouts with the original web app plot.
export default function Publication() {
  return (
    <section id="publication" className="publications" aria-labelledby="publications-title">
      <h2 id="publications-title">publications</h2>
      <ol className="bibliography">
        <li className="row">
          <div className="col abbr">
            <ProjectFigure
              src="/images/projects/imbalanced-learning-regression/distribution-demo.png"
              width={1144}
              height={480}
              alt="ImbalancedLearningRegression web app — raw and resampled density"
              sizes="(max-width: 575px) 85vw, 205px"
            />
          </div>
          <div className="col citation-body">
            <div className="title">
              <a href={doi}>Imbalanced<wbr />Learning<wbr />Regression - A Python Package to Tackle the Imbalanced Regression Problem</a>
            </div>
            <div className="author"><em>Wenglei Wu</em>, Nicholas Kunz, Paula Branco</div>
            <div className="periodical"><em>ECML PKDD</em> 2022</div>
            <div className="links">
              {Object.entries(links).map(([label, href]) => (
                <a key={label} className="btn btn-sm" href={href}>{label}</a>
              ))}
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}
