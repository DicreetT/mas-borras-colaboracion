import { PageIntro } from "@/components/community/shared";
import { CollaborationExplorer } from "@/components/community/collaboration-explorer";
export const metadata = { title: "Cómo colaborar" };
export default function CollaborationPage() {
  return (
    <>
      <PageIntro
        eyebrow="A TU MANERA, A TU RITMO"
        title="Hay muchas formas de sumar"
      >
        <p>
          Una idea, unas manos, un rato de escucha. Encuentra una oportunidad
          que encaje contigo, sin obligaciones.
        </p>
      </PageIntro>
      <CollaborationExplorer />
    </>
  );
}
