import ProjectCard from "./ProjectCard";
import ThreatProjectDetails from "./ThreatProjectDetails";

export default function Projects() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>
      <ThreatProjectDetails />
      <ProjectCard
        title="Threat Intelligence & Governance Dashboard"
        description="Dashboard Application"
        images={[
          "/images/Image1.jpeg",
          "/images/Image2.jpeg",
          "/images/Image8.jpeg",
          "/images/Image9.jpeg",
          "/images/Image10.jpeg",
          "/images/Image12.jpeg",
          "/images/Image13.jpeg",
          "/images/Image5.jpeg",
          "/images/Image7.jpeg",
        ]}
      />
    </div>
  );
}
