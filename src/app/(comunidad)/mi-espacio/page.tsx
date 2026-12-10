import { PageIntro } from "@/components/community/shared";
import { PersonalSpace } from "@/components/community/personal-space";
export const metadata = { title: "Mi espacio" };
export default function MySpacePage() {
  return (
    <>
      <PageIntro eyebrow="TU PEQUEÑO RINCÓN" title="Mi espacio en la comunidad">
        <p>
          Aquí se reúne lo que te interesa y aquello en lo que te apetece
          participar. Desde aquí puedes entrar, inscribirte o continuar como
          invitado mientras conoces la comunidad.
        </p>
      </PageIntro>
      <PersonalSpace />
    </>
  );
}
