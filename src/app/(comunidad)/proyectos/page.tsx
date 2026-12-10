import Link from "next/link";
import { PageIntro } from "@/components/community/shared";
import { ProjectExplorer } from "@/components/community/project-explorer";
export const metadata = { title: "Proyectos" };
export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="DE LA IDEA AL ENCUENTRO"
        title="Lo que estamos haciendo juntos"
          action={
          <Link className="c-button" href="/propuestas/nueva">
            Proponer un proyecto
          </Link>
        }
      >
        <p>
          Propuestas que empiezan, proyectos que crecen y pequeños pasos que
          cuidan la vida del Mas.
        </p>
      </PageIntro>
      <ProjectExplorer />
    </>
  );
}
