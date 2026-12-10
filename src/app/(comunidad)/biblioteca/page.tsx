import { PageIntro } from "@/components/community/shared";
import { DocumentLibrary } from "@/components/community/library";
export const metadata = { title: "Biblioteca" };
export default function LibraryPage() {
  return (
    <>
      <PageIntro
        eyebrow="PALABRAS QUE NOS ACOMPAÑAN"
        title="Nuestra biblioteca compartida"
      >
        <p>
          Lecturas, guías y acuerdos para seguir construyendo comunidad. En esta
          demo encontrarás textos ficticios que puedes consultar y descargar.
        </p>
      </PageIntro>
      <DocumentLibrary />
    </>
  );
}
