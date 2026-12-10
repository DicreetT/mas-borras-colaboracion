import Link from "next/link";
import { PageIntro } from "@/components/community/shared";
export default function CommunityNotFound() {
  return (
    <>
      <PageIntro
        eyebrow="VOLVAMOS A ENCONTRARNOS"
        title="No encontramos este rincón"
      >
        <p>
          El equipo o proyecto que buscas no está disponible en esta
          demostración.
        </p>
      </PageIntro>
      <Link className="c-button" href="/">
        Volver al inicio
      </Link>
    </>
  );
}
