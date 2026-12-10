import { announcements } from "@/data/community/demo";
import { PageIntro } from "@/components/community/shared";
export const metadata = { title: "Novedades" };
export default function NewsPage() {
  return (
    <>
      <PageIntro
        eyebrow="DE NUESTRA COMUNIDAD"
        title="Pequeñas noticias, vida compartida"
      >
        <p>
          Un lugar para los comunicados que nos ayudan a estar cerca. Estos
          mensajes son ejemplos de demostración.
        </p>
      </PageIntro>
      <div className="news-stack">
        {announcements.map((news) => (
          <article className="c-panel" key={news.id}>
            <p className="eyebrow">{news.date}</p>
            <h2>{news.title}</h2>
            <p>{news.text}</p>
          </article>
        ))}
      </div>
    </>
  );
}
