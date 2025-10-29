import ProjectCard from "../threat/ProjectCard";

export default function Projects() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>
      <ProjectCard
        title="Threat Intelligence & Governance Dashboard"
        description="Dashboard Application"
        images={["/images/Image1.jpeg"]}
        link="threat"
      />
      <ProjectCard
        title="Tabs Switcher"
        description="App Feature"
        images={["/images/tabswitch.png"]}
        link="tabswitch"
      />
    </div>
  );
}
