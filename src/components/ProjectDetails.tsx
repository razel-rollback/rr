import type { Project } from "@/data/projects";

const ProjectDetails = ({ project }: { project: Project }) => {
  if (!project.role && !project.keyFeatures?.length && !project.skillsDemonstrated?.length) {
    return null;
  }

  return (
    <div className="space-y-4 border-t border-border pt-4">
      {project.role && (
        <div>
          <p className="font-mono text-xs text-primary mb-1">My Role</p>
          <p className="text-sm text-muted-foreground">{project.role}</p>
        </div>
      )}
      {project.keyFeatures && project.keyFeatures.length > 0 && (
        <div>
          <p className="font-mono text-xs text-primary mb-1">Key Features</p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {project.keyFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      )}
      {project.skillsDemonstrated && project.skillsDemonstrated.length > 0 && (
        <div>
          <p className="font-mono text-xs text-primary mb-1">Skills Demonstrated</p>
          <div className="flex flex-wrap gap-2">
            {project.skillsDemonstrated.map((skill) => (
              <span
                key={skill}
                className="rounded border border-border px-2 py-1 text-xs text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
