export type Game =
    | 'Valorant'
    | 'Counter-Strike 2'
    | 'League of Legends'
    | 'Overwatch 2';

export type Role =
    | 'Duelista'
    | 'IGL'
    | 'AWPer'
    | 'Support'
    | 'Controller'
    | 'Coach'
    | 'Analista';

export type Modality = 'Presencial' | 'Híbrida' | 'Remota';

export type VerificationAPI = 'Riot Games API' | 'FACEIT API' | 'Steam API';

export interface VodClip {
    title: string;
    platform: 'YouTube' | 'Twitch' | 'Medal';
    duration: string;
    url: string;
}

export interface TalentProfile {
    id: string;
    nickname: string;
    name: string;
    game: Game;
    role: Role;
    rank: string;
    verified: boolean;
    verificationSource?: VerificationAPI;
    location: string;
    modality: Modality;
    languages: string[];
    availability: string;
    winRate: string;
    bio: string;
    vods: VodClip[];
}