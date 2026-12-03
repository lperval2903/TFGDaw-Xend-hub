import { useState } from 'react';
import type { TalentProfile } from '../types/talent';

interface TalentProfileModalProps {
    talent: TalentProfile;
    onClose: () => void;
}

export function TalentProfileModal({ talent, onClose }: TalentProfileModalProps) {
    const [invited, setInvited] = useState(false);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-xend-neon bg-xend-surface shadow-[8px_8px_0px_#39ff14]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Cabecera del Modal */}
                <div className="flex items-center justify-between border-b-2 border-xend-border bg-xend-black px-6 py-4">
                    <div className="font-mono text-xs text-zinc-400 uppercase">
                        FICHA DE SCOUTING // <span className="text-xend-neon">{talent.id}</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="cursor-pointer border border-zinc-600 px-3 py-1 font-mono text-xs font-bold text-white uppercase hover:border-xend-neon hover:text-xend-neon"
                    >
                        [X] CERRAR
                    </button>
                </div>

                {/* Contenido */}
                <div className="space-y-6 p-6">
                    {/* Identidad y Verificación */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-xend-border pb-6">
                        <div>
                            <h2 className="text-3xl font-black tracking-wide uppercase">{talent.nickname}</h2>
                            <p className="font-mono text-sm text-zinc-400">
                                {talent.name} · {talent.location} ({talent.modality})
                            </p>
                        </div>

                        {talent.verified ? (
                            <div className="border-2 border-xend-neon bg-xend-neon/10 px-3 py-2 font-mono text-xs text-xend-neon">
                                <div className="font-bold uppercase">RANGO VERIFICADO</div>
                                <div className="text-[10px] text-zinc-300">FUENTE: {talent.verificationSource}</div>
                            </div>
                        ) : (
                            <div className="border border-zinc-700 bg-xend-black px-3 py-2 font-mono text-xs text-zinc-500 uppercase">
                                SIN VERIFICACIÓN API
                            </div>
                        )}
                    </div>

                    {/* Rejilla de Métricas */}
                    <div className="grid grid-cols-2 border border-xend-border bg-xend-black font-mono text-xs sm:grid-cols-4">
                        <div className="border-r border-b border-xend-border p-3 sm:border-b-0">
                            <div className="text-[10px] text-zinc-500">JUEGO</div>
                            <div className="mt-1 font-bold text-white">{talent.game}</div>
                        </div>
                        <div className="border-b border-xend-border p-3 sm:border-r sm:border-b-0">
                            <div className="text-[10px] text-zinc-500">ROL</div>
                            <div className="mt-1 font-bold text-xend-neon">{talent.role}</div>
                        </div>
                        <div className="border-r border-xend-border p-3">
                            <div className="text-[10px] text-zinc-500">RANGO / ELO</div>
                            <div className="mt-1 font-bold text-white">{talent.rank}</div>
                        </div>
                        <div className="p-3">
                            <div className="text-[10px] text-zinc-500">WIN RATE</div>
                            <div className="mt-1 font-bold text-xend-neon">{talent.winRate}</div>
                        </div>
                    </div>

                    {/* Bio y Datos Operativos */}
                    <div className="space-y-3">
                        <h3 className="font-mono text-xs font-bold tracking-widest text-zinc-500 uppercase">
                            // Perfil Táctico
                        </h3>
                        <p className="font-mono text-sm leading-relaxed text-zinc-300">{talent.bio}</p>
                        <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs text-zinc-400">
              <span>
                DISPONIBILIDAD: <strong className="text-white">{talent.availability}</strong>
              </span>
                            <span>
                IDIOMAS: <strong className="text-white">{talent.languages.join(', ')}</strong>
              </span>
                        </div>
                    </div>

                    {/* Portafolio de VODs */}
                    <div className="space-y-3 border-t border-xend-border pt-6">
                        <h3 className="font-mono text-xs font-bold tracking-widest text-zinc-500 uppercase">
                            // Portafolio Multimedia (VODs &amp; Highlights)
                        </h3>

                        {talent.vods.length === 0 ? (
                            <p className="border border-xend-border bg-xend-black p-4 font-mono text-xs text-zinc-500">
                                ESTE PERFIL AÚN NO HA SUBIDO VODS O JUGADAS DESTACADAS.
                            </p>
                        ) : (
                            <div className="space-y-2">
                                {talent.vods.map((vod, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between border border-xend-border bg-xend-black p-3 font-mono text-xs"
                                    >
                                        <div>
                      <span className="mr-2 border border-zinc-700 px-1.5 py-0.5 text-[10px] text-xend-neon uppercase">
                        {vod.platform}
                      </span>
                                            <span className="text-zinc-200">{vod.title}</span>
                                        </div>
                                        <span className="text-zinc-500">{vod.duration}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Pie con acción de Tryout */}
                <div className="flex items-center justify-between border-t-2 border-xend-border bg-xend-black px-6 py-4">
          <span className="font-mono text-[10px] text-zinc-500 uppercase">
            INTERMEDIACIÓN SEGURA XEND_HUB
          </span>
                    <button
                        onClick={() => setInvited(true)}
                        disabled={invited}
                        className={`cursor-pointer border-2 px-5 py-2 font-mono text-xs font-black uppercase ${
                            invited
                                ? 'border-zinc-700 bg-zinc-900 text-xend-neon'
                                : 'border-xend-neon bg-xend-neon text-black hover:border-white hover:bg-white'
                        }`}
                    >
                        {invited ? '[OK] CONVOCATORIA ENVIADA' : 'CONVOCAR A TRYOUT'}
                    </button>
                </div>
            </div>
        </div>
    );
}