import { PageIntro, ImprovementCard } from "@/components/community/shared";
import { improvements } from "@/data/community/demo";

export const metadata = { title: "Cuidados y mejoras" };

export default function ImprovementsPage() {
  return (
    <>
      <PageIntro eyebrow="CUIDAR LO QUE COMPARTIMOS" title="Cuidados y mejoras del Mas">
        <p>
          Una mirada sencilla a los arreglos y recursos que ayudan a que los espacios
          estén listos para la vida compartida. Los importes de esta demo son ficticios.
        </p>
      </PageIntro>
      <div className="improvements-directory">
        {improvements.map((improvement) => (
          <ImprovementCard key={improvement.slug} improvement={improvement} />
        ))}
      </div>
      <p className="fine-print">
        Esta versión solo muestra información de ejemplo. No recoge aportaciones ni
        procesa pagos.
      </p>
    </>
  );
}
