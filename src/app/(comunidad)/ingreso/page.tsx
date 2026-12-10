import { PageIntro } from "@/components/community/shared";
import { AccessPortal } from "@/components/community/access-portal";

export const metadata = { title: "Entrar o inscribirse" };

export default function EntryPage() {
  return (
    <>
      <PageIntro eyebrow="BIENVENIDA" title="Empieza a tu manera">
        <p>
          Puedes recorrer el Mas como invitado o crear una inscripción para guardar tus
          intereses y participar en equipos, proyectos y encuentros.
        </p>
      </PageIntro>
      <AccessPortal />
    </>
  );
}
