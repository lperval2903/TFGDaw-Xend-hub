import { useState } from 'react';
import { MOCK_TALENTS } from '../data/mockTalents';
import { TalentProfileModal } from './TalentProfileModal';
import type { Game, Modality, Role, TalentProfile } from '../types/talent';

const GAMES: Game[] = ['Valorant', 'Counter-Strike 2', 'League of Legends', 'Overwatch 2'];
const ROLES: Role[] = ['Duelista', 'IGL', 'AWPer', 'Support', 'Controller', 'Coach', 'Analista'];
const MODALITIES: Modality[] = ['Presencial', 'Híbrida', 'Remota'];

export function TalentSearch() {
    const [query, setQuery] = useState('');
    const [selectedGame, setSelectedGame] = useState<string>('ALL');
    const [selectedRole, setSelectedRole] = useState<string>('ALL');
    const [selectedModality, setSelectedModality] = useState<string>('ALL');
    const [onlyVerified, setOnlyVerified] = useState(false);
    const [selectedTalent, setSelectedTalent] = useState<TalentProfile | null>(null);

    const filteredTalents = MOCK_TALENTS.filter((talent) => {
        const matchesQuery =
            talent.nickname.toLowerCase().includes(query.toLowerCase()) ||
            talent.location.toLowerCase().includes(query.toLowerCase()) ||
            talent.rank.toLowerCase().includes(query.toLowerCase());

        const matchesGame = selectedGame === 'ALL' || talent.game === selectedGame;
        const matchesRole = selectedRole === 'ALL' || talent.role === selectedRole;
        const matchesModality = selectedModality === 'ALL' || talent.modality === selectedModality;
        const matchesVerified = !onlyVerified || talent.verified;

        return matchesQuery && matchesGame && matchesRole && matchesModality && matchesVerified;
    });

    const resetFilters = () => {
        setQuery('');
        setSelectedGame('ALL');
        setSelectedRole('ALL');
        setSelectedModality('ALL');
        setOnlyVerified(false);
    };

    return (
        <section className="border-b-2 border-xend-border">
            {/* Cabecera de sección */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-xend-border bg-xend-surface px-6 py-4">
                <h2 className="text-lg font-black tracking-widest uppercase">
                    // Base de Talento <span className="text-xend-neon">[{filteredTalents.length}]</span>
                </h2>
                <button
                    onClick={resetFilters}
                    className="cursor-pointer border border-zinc-600 px-3 py-1 font-mono text-xs text-zinc-300 uppercase hover:border-xend-neon hover:text-xend-neon"
                >
                    Limpiar filtros
                </button>
            </div>

            {/* Barra de filtros rígida */}
            <div className="grid border-b-2 border-xend-border bg-xend-black sm:grid-cols-2 lg:grid-cols-5">
                {/* Buscador de texto */}
                <div className="border-b border-xend-border p-4 lg:border-r lg:border-b-0">
                    <label className="mb-1 block font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                        Buscar (Nick / Ciudad / Rango)
                    </label>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ej: Málaga, Radiant..."
                        className="w-full border border-zinc-700 bg-xend-surface px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-600 focus:border-xend-neon focus:outline-none"
                    />
                </div>

                {/* Filtro Juego */}
                <div className="border-b border-xend-border p-4 lg:border-r lg:border-b-0">
                    <label className="mb-1 block font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                        Videojuego
                    </label>
                    <select
                        value={selectedGame}
                        onChange={(e) => setSelectedGame(e.target.value)}
                        className="w-full cursor-pointer border border-zinc-700 bg-xend-surface px-3 py-2 font-mono text-xs text-white focus:border-xend-neon focus:outline-none"
                    >
                        <option value="ALL">TODOS LOS JUEGOS</option>
                        {GAMES.map((game) => (
                            <option key={game} value={game}>
                                {game.toUpperCase()}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Filtro Rol */}
                <div className="border-b border-xend-border p-4 lg:border-r lg:border-b-0">
                    <label className="mb-1 block font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                        Rol Técnico
                    </label>
                    <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="w-full cursor-pointer border border-zinc-700 bg-xend-surface px-3 py-2 font-mono text-xs text-white focus:border-xend-neon focus:outline-none"
                    >
                        <option value="ALL">TODOS LOS ROLES</option>
                        {ROLES.map((role) => (
                            <option key={role} value={role}>
                                {role.toUpperCase()}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Filtro Modalidad */}
                <div className="border-b border-xend-border p-4 lg:border-r lg:border-b-0">
                    <label className="mb-1 block font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                        Modalidad
                    </label>
                    <select
                        value={selectedModality}
                        onChange={(e) => setSelectedModality(e.target.value)}
                        className="w-full cursor-pointer border border-zinc-700 bg-xend-surface px-3 py-2 font-mono text-xs text-white focus:border-xend-neon focus:outline-none"
                    >
                        <option value="ALL">CUALQUIERA</option>
                        {MODALITIES.map((mod) => (
                            <option key={mod} value={mod}>
                                {mod.toUpperCase()}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Checkbox Verificados */}
                <div className="flex items-end p-4">
                    <button
                        type="button"
                        onClick={() => setOnlyVerified(!onlyVerified)}
                        className={`w-full cursor-pointer border-2 px-3 py-2 font-mono text-xs font-bold uppercase transition-colors ${
                            onlyVerified
                                ? 'border-xend-neon bg-xend-neon text-black'
                                : 'border-zinc-700 bg-xend-surface text-zinc-300 hover:border-xend-neon'
                        }`}
                    >
                        {onlyVerified ? '[X] SOLO VERIFICADOS API' : '[ ] SOLO VERIFICADOS API'}
                    </button>
                </div>
            </div>

            {/* Rejilla de resultados */}
            {filteredTalents.length === 0 ? (
                <div className="p-12 text-center font-mono text-sm text-zinc-500">
                    NO SE HAN ENCONTRADO PERFILES CON ESOS PARÁMETROS.
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3">
                    {filteredTalents.map((talent) => (
                        <article
                            key={talent.id}
                            className="flex flex-col justify-between border-r border-b border-xend-border bg-xend-surface p-6 transition-colors hover:bg-zinc-900"
                        >
                            <div>
                                {/* Top bar de tarjeta */}
                                <div className="flex items-start justify-between gap-2 border-b border-xend-border pb-4">
                                    <div>
                                        <span className="font-mono text-[10px] text-zinc-500">{talent.id}</span>
                                        <h3 className="text-xl font-black tracking-wide uppercase">{talent.nickname}</h3>
                                        <p className="font-mono text-xs text-zinc-400">{talent.name}</p>
                                    </div>

                                    {talent.verified ? (
                                        <span className="border border-xend-neon bg-xend-neon/10 px-2 py-1 font-mono text-[10px] font-bold text-xend-neon uppercase">
                      API OK
                    </span>
                                    ) : (
                                        <span className="border border-zinc-700 px-2 py-1 font-mono text-[10px] text-zinc-500 uppercase">
                      SIN VERIFICAR
                    </span>
                                    )}
                                </div>

                                {/* Datos técnicos */}
                                <div className="mt-4 space-y-2 font-mono text-xs">
                                    <div className="flex justify-between">
                                        <span className="text-zinc-500">JUEGO:</span>
                                        <span className="font-bold text-white">{talent.game}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-zinc-500">ROL:</span>
                                        <span className="font-bold text-xend-neon">{talent.role}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-zinc-500">RANGO:</span>
                                        <span className="text-zinc-200">{talent.rank}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-zinc-500">WIN RATE:</span>
                                        <span className="text-zinc-200">{talent.winRate}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-zinc-500">UBICACIÓN:</span>
                                        <span className="text-zinc-200">
                      {talent.location} ({talent.modality})
                    </span>
                                    </div>
                                </div>
                            </div>

                            {/* Pie de tarjeta */}
                            <div className="mt-6 flex items-center justify-between border-t border-xend-border pt-4">
                <span className="font-mono text-[10px] text-zinc-500 uppercase">
                  {talent.verificationSource ?? 'Pendiente de API'}
                </span>
                                <button
                                    onClick={() => setSelectedTalent(talent)}
                                    className="cursor-pointer border border-xend-neon px-3 py-1.5 font-mono text-xs font-bold text-xend-neon uppercase hover:bg-xend-neon hover:text-black"
                                >
                                    Ver Perfil
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {/* Modal de detalle de perfil */}
            {selectedTalent && (
                <TalentProfileModal
                    talent={selectedTalent}
                    onClose={() => setSelectedTalent(null)}
                />
            )}
        </section>
    );
}