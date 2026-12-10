import { AccessPortal } from "@/components/community/access-portal";

export const metadata = { title: "Entrar o inscribirse" };

export default function EntryPage() {
  return (
    <section className="home-entry" aria-labelledby="home-entry-title">
      <p className="eyebrow">AMIGOS DEL MAS</p>
      <h1 id="home-entry-title">¿Ya formas parte?</h1>
      <p className="home-entry-copy">
        Entra, inscríbete o sigue como invitado. Primero puedes mirar con calma;
        cuando quieras participar, podrás crear tu inscripción.
      </p>
      <AccessPortal />
    </section>
  );
}
