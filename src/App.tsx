import { TalentSearch } from './components/TalentSearch';

export default function App() {
  return (
      <div className="min-h-screen bg-xend-black text-zinc-100 selection:bg-xend-neon selection:text-black">
        {/* Barra superior rígida con divisores verticales */}
        <header className="border-b-2 border-xend-border bg-xend-surface">
          <div className="mx-auto flex max-w-7xl items-stretch justify-between">
            {/* Logo */}
            <div className="flex items-center border-r-2 border-xend-border px-6 py-4">
            <span className="text-xl font-black tracking-widest uppercase">
              XEND<span className="text-xend-neon">_HUB</span>
            </span>
            </div>

            {/* Navegación */}
            <nav className="hidden flex-1 items-stretch md:flex">
              <a
                  href="#"
                  className="flex items-center border-r border-xend-border px-6 text-xs font-bold tracking-widest text-zinc-400 uppercase hover:bg-zinc-900 hover:text-xend-neon"
              >
                Scouting
              </a>
              <a
                  href="#"
                  className="flex items-center border-r border-xend-border px-6 text-xs font-bold tracking-widest text-zinc-400 uppercase hover:bg-zinc-900 hover:text-xend-neon"
              >
                Tryouts Málaga
              </a>
              <a
                  href="#"
                  className="flex items-center border-r border-xend-border px-6 text-xs font-bold tracking-widest text-zinc-400 uppercase hover:bg-zinc-900 hover:text-xend-neon"
              >
                Clubes B2B
              </a>
              <a
                  href="#"
                  className="flex items-center border-r border-xend-border px-6 text-xs font-bold tracking-widest text-zinc-400 uppercase hover:bg-zinc-900 hover:text-xend-neon"
              >
                Salud &amp; PRL
              </a>
            </nav>

            {/* Acción principal */}
            <div className="flex items-center px-6 py-3">
              <button className="cursor-pointer border-2 border-xend-neon bg-xend-neon px-5 py-2 text-xs font-black tracking-widest text-black uppercase transition-transform active:translate-x-0.5 active:translate-y-0.5">
                Acceso Club / Jugador
              </button>
            </div>
          </div>
        </header>

        {/* Bloque Hero en rejilla técnica */}
        <main className="mx-auto max-w-7xl border-x-2 border-xend-border">
          <section className="grid border-b-2 border-xend-border lg:grid-cols-12">
            {/* Columna izquierda: Mensaje principal */}
            <div className="p-8 sm:p-12 lg:col-span-8 lg:border-r-2 lg:border-xend-border">
              <div className="mb-6 inline-block border border-xend-neon bg-xend-neon/10 px-3 py-1 font-mono text-xs font-bold tracking-widest text-xend-neon uppercase">
                [HUB MÁLAGA // POLO DIGITAL]
              </div>

              <h1 className="text-4xl leading-none font-black tracking-tight uppercase sm:text-6xl">
                Reclutamiento y Scouting <span className="text-xend-neon">Verificado</span>
              </h1>

              <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-zinc-400">
                Plataforma de intermediación laboral para eSports. Filtra jugadores, coaches y analistas con métricas oficiales de Riot Games, FACEIT y Steam.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="cursor-pointer border-2 border-xend-neon bg-xend-neon px-6 py-3 text-sm font-black tracking-wider text-black uppercase shadow-[4px_4px_0px_#27272a] hover:bg-white hover:border-white">
                  Explorar Talento
                </button>
                <button className="cursor-pointer border-2 border-zinc-600 bg-transparent px-6 py-3 text-sm font-black tracking-wider text-white uppercase hover:border-xend-neon hover:text-xend-neon">
                  Publicar Tryout
                </button>
              </div>
            </div>

            {/* Columna derecha: Panel de estado del sistema */}
            <div className="flex flex-col justify-between bg-xend-surface p-8 font-mono text-xs lg:col-span-4">
              <div className="space-y-4">
                <div className="border-b border-xend-border pb-2 font-bold tracking-widest text-zinc-500 uppercase">
                  // Estado de Integraciones
                </div>
                <div className="flex items-center justify-between border border-xend-border bg-xend-black p-3">
                  <span>RIOT GAMES API</span>
                  <span className="font-bold text-xend-neon">READY</span>
                </div>
                <div className="flex items-center justify-between border border-xend-border bg-xend-black p-3">
                  <span>FACEIT API</span>
                  <span className="font-bold text-xend-neon">READY</span>
                </div>
                <div className="flex items-center justify-between border border-xend-border bg-xend-black p-3">
                  <span>STEAM WEB API</span>
                  <span className="font-bold text-xend-neon">READY</span>
                </div>
              </div>

              <div className="mt-8 border-t border-xend-border pt-4 text-zinc-500">
                MODO: PRESENCIAL (MÁLAGA) / HÍBRIDO / REMOTO
              </div>
            </div>
          </section>

          {/* Motor de búsqueda de talento */}
          <TalentSearch />
        </main>
      </div>
  );
}