import Link from "next/link";
import { notFound } from "next/navigation";
import { improvements } from "@/data/community/demo";
import { financialProgress } from "@/domain/community/progress";
import { ImprovementCard } from "@/components/community/shared";
import { LevitationProgress } from "@/components/progress/levitation-progress";

export function generateStaticParams() {
  return improvements.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: improvements.find((item) => item.slug === slug)?.title ?? "Mejora no encontrada" };
}

export default async function ImprovementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const improvement = improvements.find((item) => item.slug === slug);
  if (!improvement) notFound();
  const progress = financialProgress(improvement.targetCents, improvement.coveredCents);
  return (
    <>
      <Link className="text-link back-link" href="/mejoras">Volver a cuidados y mejoras</Link>
      <div className="project-detail-heading">
        <div>
          <p className="eyebrow">UN CUIDADO DEL MAS</p>
          <h1>{improvement.title}</h1>
          <p>{improvement.description}</p>
          <p className="team-names">{improvement.location}</p>
        </div>
        <span className="project-status running">{improvement.status}</span>
      </div>
      <div className="detail-grid improvement-detail-grid">
        <section className="c-panel">
          <h2>Qué estamos cuidando</h2>
          <p>{improvement.description}</p>
          <h3>Cómo leer este avance</h3>
          <p>
            El porcentaje indica la parte del importe orientativo que aparece cubierta
            en esta demo. Cuando aún no hay una cifra concreta, lo dejamos como “Por
            definir” para no crear una expectativa falsa.
          </p>
          <ImprovementCard improvement={improvement} />
        </section>
        <aside>
          <section className="c-panel project-progress-detail">
            <p className="eyebrow">AVANCE ECONÓMICO</p>
            <h2>Cada ayuda cuenta</h2>
            <LevitationProgress
              title={improvement.title}
              milestones={[]}
              percentOverride={progress.percent}
              detailLabel={progress.percent === null ? "Importe por definir" : "avance cubierto"}
            />
            <p className="fine-print">
              Demostración local · no hay pagos ni solicitudes de dinero en esta versión.
            </p>
          </section>
          <section className="c-panel">
            <h2>¿Quieres ayudar?</h2>
            <p>
              Puedes dejar una idea o acercarte al equipo correspondiente. La forma de
              colaborar se acordará antes de publicar cualquier paso.
            </p>
            <Link className="c-button" href="/propuestas/nueva">Compartir una idea</Link>
          </section>
        </aside>
      </div>
    </>
  );
}
