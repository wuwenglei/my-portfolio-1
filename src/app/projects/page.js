import ProjectsSection from "../components/ProjectsSection";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="post" id="projects">
      <header className="post-header">
        <h1 className="post-title">projects</h1>
      </header>
      <ProjectsSection />
    </div>
  );
}
