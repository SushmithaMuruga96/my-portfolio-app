import ProjectCard from "./ProjectCard";
import ThreatProjectDetails from "./ThreatProjectDetails";

export default function Threat() {
  return (
    <div className="p-6">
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
        link="none"
      />
      <ThreatProjectDetails />
    </div>
  );
}
