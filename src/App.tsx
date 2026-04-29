import {
  FORM_IFRAME_MIN_HEIGHT_PX,
  galleryImagePaths,
  getFormEmbedUrl,
  getYoutubeVideoIds,
} from "./config";

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a1628]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#" className="text-sm font-semibold tracking-tight text-white sm:text-base">
          Hillel Latam Trip
        </a>
        <nav className="flex flex-wrap items-center justify-end gap-2 text-sm text-white/90 sm:gap-4">
          <a href="#propuesta" className="hover:text-[#e8c088]">
            El viaje
          </a>
          <a href="#precio" className="hover:text-[#e8c088]">
            Precio
          </a>
          <a href="#preinscripcion" className="font-medium text-[#e8c088] hover:underline">
            Preinscribite
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f2744]/40 to-[#0a1628]" aria-hidden />
      <img
        src="/assets/banner-hillel-club-med.jpg"
        alt=""
        className="h-[min(52vh,420px)] w-full object-cover sm:h-[min(56vh,480px)]"
      />
      <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-[#e8c088]">
          Club Med · Angra dos Reis · Río de Janeiro
        </p>
        <h1 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Hillel Latam Trip – Club Med
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
          28/5 al 31/5 ·{" "}
          <span className="font-semibold text-white">Río de Janeiro</span>
        </p>
        <p className="mt-3 max-w-2xl text-base text-white/85">
          Jóvenes judíos de <strong className="font-semibold text-white">18 a 35 años</strong> de
          Buenos Aires, Córdoba, Montevideo, São Paulo y Río{" "}
          <span aria-hidden>🌊☀️</span>
        </p>
        <p className="mt-4 max-w-2xl text-base text-white/90">
          ¿Estás para dormir en un resort todo incluido con vista al mar? Playita, fútbol, tenis,
          deportes acuáticos, y comida y bebida all inclusive.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#preinscripcion"
            className="inline-flex items-center justify-center rounded-full bg-[#e8c088] px-6 py-3 text-sm font-semibold text-[#0a1628] shadow-lg shadow-black/20 transition hover:bg-[#f0d4a8]"
          >
            Preinscribite
          </a>
          <a
            href="#galeria"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/10"
          >
            Ver fotos
          </a>
        </div>
      </div>
    </section>
  );
}

function Propuesta() {
  return (
    <section id="propuesta" className="scroll-mt-24 border-b border-white/10 bg-[#0f2744]/50 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">La propuesta</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/90">
          Nos vamos a un <strong className="text-white">Club Med en Angra dos Reis</strong>, en la
          costa de Río de Janeiro: resort frente al mar, ambiente joven y la experiencia todo
          incluido que caracteriza a Club Med.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            "Vista al mar y playa",
            "Deportes y actividades (fútbol, tenis, deportes acuáticos y más)",
            "Comida y bebida all inclusive",
            "Menú kosher style (como indica la preinscripción)",
          ].map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl border border-white/10 bg-[#0a1628]/60 px-4 py-3 text-white/90"
            >
              <span className="mt-0.5 shrink-0 text-[#e8c088]" aria-hidden>
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Precio() {
  return (
    <section id="precio" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Precio y logística</h2>
        <div className="mt-6 rounded-2xl border border-[#e8c088]/35 bg-gradient-to-br from-[#153a5c]/80 to-[#0a1628] p-6 sm:p-8">
          <p className="text-xl font-semibold leading-snug text-white sm:text-2xl">
            Vos solo tenés que llegar a Río y pagar{" "}
            <span className="text-[#e8c088]">U$D 200</span>. Del resto nos ocupamos nosotros.
          </p>
          <p className="mt-4 text-white/85">
            Los detalles finales te los confirma el equipo de Hillel según cupos y condiciones del
            viaje.
          </p>
          <a
            href="#preinscripcion"
            className="mt-6 inline-flex rounded-full bg-[#e8c088] px-5 py-2.5 text-sm font-semibold text-[#0a1628] hover:bg-[#f0d4a8]"
          >
            Quiero preinscribirme
          </a>
        </div>
      </div>
    </section>
  );
}

function Preinscripcion() {
  const formUrl = getFormEmbedUrl();

  return (
    <section
      id="preinscripcion"
      className="scroll-mt-24 border-y border-white/10 bg-[#0f2744]/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">Preinscripción</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-white/90">
          Cupos limitados. Completá el formulario embebido acá abajo: la información llega como
          respuestas al mismo Google Form de Hillel.
        </p>
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-white shadow-xl shadow-black/30">
          <iframe
            title="Preinscripción – Hillel Latam Trip Club Med"
            src={formUrl}
            width="100%"
            height={FORM_IFRAME_MIN_HEIGHT_PX}
            style={{ minHeight: FORM_IFRAME_MIN_HEIGHT_PX }}
            className="w-full border-0 bg-white"
            loading="lazy"
          />
        </div>
        <p className="mt-4 text-center text-sm text-white/60">
          ¿Problemas para ver el formulario?{" "}
          <a
            href="https://forms.gle/SuRRzCEmg8PajfcQ7"
            className="text-[#e8c088] underline hover:text-[#f0d4a8]"
            target="_blank"
            rel="noreferrer"
          >
            Abrilo en una pestaña nueva
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function Galeria() {
  return (
    <section id="galeria" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Galería</h2>
        <p className="mt-3 max-w-2xl text-white/85">
          Material de campaña Hillel. Sumá más imágenes copiando archivos desde la carpeta{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#e8c088]">Diseño/</code> a{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#e8c088]">
            public/assets/
          </code>{" "}
          y actualizá la lista en <code className="text-sm text-white/70">src/config.ts</code>.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {galleryImagePaths.map((src) => (
            <figure
              key={src}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#0f2744]/30"
            >
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Videos() {
  const ids = getYoutubeVideoIds();

  return (
    <section className="border-t border-white/10 bg-[#0a1628] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Videos del resort</h2>
        <p className="mt-3 max-w-2xl text-white/85">
          Mirá material de Club Med y la región de Angra dos Reis. Podés configurar uno o más videos
          con la variable <code className="text-sm text-[#e8c088]">VITE_YOUTUBE_VIDEO_IDS</code> en{" "}
          <code className="text-sm text-white/70">.env</code> (IDs separados por coma), por ejemplo:{" "}
          <code className="text-sm text-white/60">VITE_YOUTUBE_VIDEO_IDS=VIDEO_ID_A,VIDEO_ID_B</code>.
        </p>
        {ids.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-white/20 bg-[#0f2744]/40 px-6 py-10 text-center text-white/70">
            <p className="font-medium text-white/90">Aún no hay videos configurados</p>
            <p className="mt-2 text-sm">
              Buscá en YouTube &quot;Club Med Angra&quot; o &quot;Club Med Rio&quot;, copiá el ID del
              video (la parte después de <code className="text-white/80">v=</code> en la URL) y
              agregalo en <code className="text-[#e8c088]">.env</code>.
            </p>
            <a
              href="https://www.youtube.com/results?search_query=Club+Med+Angra+dos+Reis"
              className="mt-4 inline-block text-[#e8c088] underline hover:text-[#f0d4a8]"
              target="_blank"
              rel="noreferrer"
            >
              Buscar en YouTube
            </a>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {ids.map((id) => (
              <div
                key={id}
                className="aspect-video overflow-hidden rounded-xl border border-white/10 shadow-lg"
              >
                <iframe
                  title={`YouTube ${id}`}
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${id}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-5xl px-4 text-center text-sm text-white/55 sm:px-6">
        <p>Hillel Latam Trip – Club Med · Angra dos Reis, Río de Janeiro</p>
        <p className="mt-2">Mayo 2026 · Preinscripción con cupos limitados</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Nav />
      <main>
        <Hero />
        <Propuesta />
        <Precio />
        <Preinscripcion />
        <Galeria />
        <Videos />
      </main>
      <Footer />
    </div>
  );
}
