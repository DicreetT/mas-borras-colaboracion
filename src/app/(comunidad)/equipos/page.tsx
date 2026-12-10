import { PageIntro, TeamCard } from "@/components/community/shared";
import { teams } from "@/data/community/demo";
export const metadata = { title: "Equipos de trabajo" };
export default function TeamsPage() {
  return (
    <>
      <PageIntro
        eyebrow="ENCONTRAR TU LUGAR"
        title="Cinco equipos. Un mismo cuidado."
      >
        <p>
          Cada equipo aporta una mirada. Puedes acercarte a varios y participar
          según tus intereses y posibilidades.
        </p>
      </PageIntro>
      <div className="team-grid teams-directory">
        {teams.map((team) => (
          <TeamCard key={team.slug} team={team} />
        ))}
      </div>
      <div className="gentle-note">
        <h2>Participar empieza por conocernos</h2>
        <p>
          Algunos equipos están abiertos a la inscripción directa. En otros,
          quien coordina acompaña tu incorporación. En esta demo puedes explorar
          ambos caminos, sin compromisos.
        </p>
      </div>
    </>
  );
}
