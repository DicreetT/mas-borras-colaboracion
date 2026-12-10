import { PageIntro } from "@/components/community/shared";
import { ProposalForm } from "@/components/community/proposal-form";
import { projects, teams } from "@/data/community/demo";
export const metadata = { title: "Compartir una idea" };
export default async function ProposalPage({
  searchParams,
}: {
  searchParams: Promise<{ equipo?: string; proyecto?: string; paso?: string }>;
}) {
  const { equipo, proyecto, paso } = await searchParams;
  const project = projects.find((item) => item.slug === proyecto);
  const milestone = project?.milestones.find((item) => item.id === paso);
  return (
    <>
      <PageIntro
        eyebrow="TODO EMPIEZA CON UNA IDEA"
        title="¿Qué te gustaría proponer?"
      >
        <p>
          No necesitas tenerlo todo resuelto. Comparte qué imaginas y para qué,
          y podremos seguir dándole forma juntos.
        </p>
      </PageIntro>
      <ProposalForm
        initialTeam={
          project?.teams[0] ?? (teams.some((team) => team.slug === equipo) ? equipo! : "")
        }
        projectSlug={project?.slug}
        projectTitle={project?.title}
        stepId={milestone?.id}
        stepTitle={milestone?.title}
      />
    </>
  );
}
