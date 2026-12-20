import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { sounds } from '../../utils/audio';
import { TypingGame } from './TypingGame';
import { MouseAgilityGame } from './MouseAgilityGame';
import { MouseAgilityV2Game } from './MouseAgilityV2Game';
import { Game2048Binary } from './Game2048Binary';
import { CyberSafeDetective } from './CyberSafeDetective';
import { FileOrganizerGame } from './FileOrganizerGame';
import { BinaryFactoryGame } from './BinaryFactoryGame';
import { AlgorithmMazeGame } from './AlgorithmMazeGame';
import { FirewallDefenderGame } from './FirewallDefenderGame';
import { PCBuilderGame } from './PCBuilderGame';
import { RGBPixelMasterGame } from './RGBPixelMasterGame';
import { ByteSliderGame } from './ByteSliderGame';
import { FileDropGame } from './FileDropGame';
import { VirusSweeperGame } from './VirusSweeperGame';
import { CyberDinoRunner } from './CyberDinoRunner';
import { RedstoneLogicLab } from './RedstoneLogicLab';
import { MinecraftVoxelArchitect } from './MinecraftVoxelArchitect';
import { RobloxClickerDuelGame } from './RobloxClickerDuelGame';
import { PageCraftArcadeGame } from './PageCraftArcadeGame';
import { HackerDefenderDuelGame } from './HackerDefenderDuelGame';
import { CyberSnakeGame } from './CyberSnakeGame';
import { CircuitMasterGame } from './CircuitMasterGame';
import { CyberInvadersGame } from './CyberInvadersGame';
import { CyberPacmanGame } from './CyberPacmanGame';
import { CyberArkanoidGame } from './CyberArkanoidGame';
import { CyberFroggerGame } from './CyberFroggerGame';
import { CyberSokobanGame } from './CyberSokobanGame';
import { CyberAsteroidsGame } from './CyberAsteroidsGame';
import { ViceLeonidaCyberRun } from './ViceLeonidaCyberRun';
import { ViceLeonidaOpenWorld } from './ViceLeonidaOpenWorld';
import { ViceLeonidaClickerGame } from './ViceLeonidaClickerGame';
import { AiSwarmSurvivorsGame } from './AiSwarmSurvivorsGame';
import { DoomsdayProtocolGame } from './DoomsdayProtocolGame';
import { NexusDefenseTDGame } from './NexusDefenseTDGame';
import { CyberPulseDashGame } from './CyberPulseDashGame';
import { CyberDashBeatWaveGame } from './CyberDashBeatWaveGame';
import { BattleworldIncursionGame } from './BattleworldIncursionGame';
import { WhatIsMillionaireGame } from './WhatIsMillionaireGame';
import { RealOrAiGame } from './RealOrAiGame';
import { BacOjiPredictorGame } from './BacOjiPredictorGame';
import { PhishShield2027Game } from './PhishShield2027Game';
import { GameLockedModal } from '../common/GameLockedModal';
import { forceScrollToTop } from '../../utils/scrollHelper';
import {
  subscribeGameSettings,
  isGameOpen,
  GameSettings,
  DEFAULT_GAME_SETTINGS,
  ALL_GAMES,
} from '../../lib/gameControlService';
import { getGameAllTimeRecords, GameRecord, getActiveStudent } from '../../lib/studentAuthService';
import {
  Gamepad2,
  Keyboard,
  MousePointer,
  Binary,
  ShieldAlert,
  Folder,
  Zap,
  Bot,
  ShieldCheck,
  Trophy,
  Crown,
  Star,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Flame,
  HardDrive,
  School,
  Cpu,
  Palette,
  Layers,
  FileDown,
  Biohazard,
  Swords,
  Footprints,
  Boxes,
  Lock,
  LayoutTemplate,
  Rocket,
  Ghost,
  Search,
  X,
} from 'lucide-react';

interface ArcadeHubProps {
  studentName?: string;
  initialGame?: ActiveGame;
  onActiveGameChange?: (game: ActiveGame) => void;
  onBackToCatalog: () => void;
  onOpenDuel?: () => void;
}

export type ActiveGame = 'hub' | 'typing' | 'mouse' | 'mouse_v2' | '2048' | 'pcbuilder' | 'detective' | 'files' | 'binary_factory' | 'maze' | 'firewall' | 'rgb_pixel' | 'byte_slider' | 'file_drop' | 'virus_sweeper' | 'cyber_dino' | 'redstone_lab' | 'voxel_architect' | 'roblox_clicker' | 'page_craft' | 'hacker_defense' | 'cyber_snake' | 'circuit_master' | 'cyber_invaders' | 'cyber_pacman' | 'cyber_arkanoid' | 'cyber_frogger' | 'cyber_sokoban' | 'cyber_asteroids' | 'vice_leonida' | 'vice_leonida_world' | 'vice_leonida_clicker' | 'ai_swarm_survivors' | 'doomsday_protocol' | 'nexus_defense_td' | 'cyber_pulse_dash' | 'cyber_dash_beat_wave' | 'battleworld_incursion' | 'what_is_millionaire' | 'real_or_ai' | 'bac_oji_predictor' | 'phish_shield_2027';
type ArcadeCategory = 'all' | 'retro' | 'logic' | 'cyber' | 'agility';

const ARCADE_CARD_META: Record<Exclude<ActiveGame, 'hub'>, { cat: Exclude<ArcadeCategory, 'all'>; search: string }> = {
  phish_shield_2027: { cat: 'cyber', search: 'phishing ai 2027 vishing deepfake voce clonata dnsc smishing qrishing atacuri cibernetice spf dkim dmarc inbox whatsapp discord steam anydesk' },
  bac_oji_predictor: { cat: 'logic', search: 'bac 2027 oji 2027 informatica grile ce afiseaza algoritmul pseudocod c++ recursivitate backtracking grafuri arbori complexitate simulare 24 martie 17 iunie' },
  real_or_ai: { cat: 'cyber', search: 'real sau ai deepfake c2pa synthid eu ai act articolul 50 halucinatii cod phishing voce clonata spectrograma forensic detectiv content credentials' },
  what_is_millionaire: { cat: 'logic', search: 'milionarul tic ce este x algoritm ip iot dns https firewall cloud ai llm quiz vreau sa fiu milionar milioner explicat simplu' },
  battleworld_incursion: { cat: 'cyber', search: 'avengers doomsday battleworld incursion doctor doom victor earth 828 fantastic four x-men gambit cyclops reed herbie squad boss' },
  cyber_dash_beat_wave: { cat: 'agility', search: 'cyber dash beat wave geometry dash roblox obby rhythm gravity flip cube ship wave ball ufo web audio practice endless' },
  cyber_pulse_dash: { cat: 'agility', search: 'cyber pulse dash geometry dash rhythm music cube ship wave ufo boolean logic gates practice endless skins' },
  nexus_defense_td: { cat: 'cyber', search: 'nexus defense td tower defense roblox tds bloons firewall laser cryo cooler antivirus sniper regex trap quantum beam endless trojans ransomware ddos' },
  doomsday_protocol: { cat: 'cyber', search: 'avengers doomsday protocol multivers multiverse reactor clicker firewall bots cloud linux terminal binary logic gates' },
  vice_leonida_clicker: { cat: 'cyber', search: 'gta 6 gta6 vice leonida clicker tycoon syndicate lucia jason vcpd botnet prestige cloud' },
  ai_swarm_survivors: { cat: 'cyber', search: 'ai swarm survivors vampire brotato roguelike bullet heaven weapons evolution dash boss terminal armory' },
  vice_leonida_world: { cat: 'cyber', search: 'gta 6 gta6 vice leonida open world sandbox car driving lucia jason vcpd keys mount kalaga ambrosia grassrivers airboat' },
  vice_leonida: { cat: 'cyber', search: 'gta 6 gta6 vice leonida city lucia jason beach port gellhorn grassrivers airboat binary' },
  cyber_asteroids: { cat: 'retro', search: 'asteroids 1979 vector space ship boss ozn' },
  cyber_sokoban: { cat: 'retro', search: 'sokoban 1982 server crates portals logic' },
  cyber_frogger: { cat: 'retro', search: 'frogger 1981 network hopper trojan server' },
  cyber_arkanoid: { cat: 'retro', search: 'arkanoid 1986 brick breaker firewall laser' },
  cyber_pacman: { cat: 'retro', search: 'pacman retro bit crusher ghosts maze' },
  cyber_invaders: { cat: 'retro', search: 'invaders space galaxy malware overclock' },
  cyber_dino: { cat: 'retro', search: 'dino matrix rush chrome runner laser' },
  '2048': { cat: 'logic', search: '2048 binar binary bytes puzzle puteri 2' },
  redstone_lab: { cat: 'logic', search: 'redstone minecraft circuite logic gates ram alu' },
  binary_factory: { cat: 'logic', search: 'decodor binar bit factory 0 1 switches' },
  maze: { cat: 'logic', search: 'labirint algoritmic maze robot loops' },
  byte_slider: { cat: 'logic', search: 'byte slider jocul 15 puzzle bit kb mb gb' },
  cyber_snake: { cat: 'logic', search: 'snake sarpele algoritmic scratch code' },
  detective: { cat: 'cyber', search: 'detectiv cyber-safe phishing sms email lupa' },
  firewall: { cat: 'cyber', search: 'firewall defender scut antivirus network port' },
  virus_sweeper: { cat: 'cyber', search: 'minesweeper virus sweeper cautatorul de virusi' },
  hacker_defense: { cat: 'cyber', search: 'hacker vs defender atac peticire 1v1' },
  pcbuilder: { cat: 'cyber', search: 'pc builder constructor cpu ram ssd gpu' },
  circuit_master: { cat: 'cyber', search: 'circuit master arduino smart city sensors' },
  voxel_architect: { cat: 'cyber', search: 'minecraft voxel architect ram alu gates' },
  typing: { cat: 'agility', search: 'typing vitezomanul tastaturii wpm cuvinte' },
  mouse: { cat: 'agility', search: 'mouse master maestrul click drag drop' },
  mouse_v2: { cat: 'agility', search: 'mouse master 2.0 pro cps laser dpi' },
  files: { cat: 'agility', search: 'sortatorul de fisiere file organizer docx jpg zip' },
  file_drop: { cat: 'agility', search: 'file drop tetris fisiere extensii' },
  rgb_pixel: { cat: 'agility', search: 'rgb pixel master grafica culori bitmap' },
  roblox_clicker: { cat: 'agility', search: 'roblox blox clicker pet gacha boss' },
  page_craft: { cat: 'agility', search: 'pagecraft word layout tabele revista a4' },
};

export const ArcadeHub: React.FC<ArcadeHubProps> = ({ studentName, initialGame = 'hub', onActiveGameChange, onBackToCatalog, onOpenDuel }) => {
  const { lang } = useLanguage();
  const [activeGame, setActiveGameState] = useState<ActiveGame>(initialGame);
  const [arcadeCategory, setArcadeCategory] = useState<ArcadeCategory>('all');
  const [arcadeSearch, setArcadeSearch] = useState('');
  const [gameSettings, setGameSettings] = useState<GameSettings>(DEFAULT_GAME_SETTINGS);
  const [lockedModalInfo, setLockedModalInfo] = useState<{ id: string; title: string } | null>(null);
  const [allTimeRecords, setAllTimeRecords] = useState<Record<string, GameRecord>>({});

  const setActiveGame = (nextGame: ActiveGame) => {
    setActiveGameState(nextGame);
    onActiveGameChange?.(nextGame);
  };

  useEffect(() => {
    if (initialGame && initialGame !== 'hub') {
      setActiveGameState(initialGame);
    }
  }, [initialGame]);

  const isArcadeCardVisible = (gameId: Exclude<ActiveGame, 'hub'>) => {
    const meta = ARCADE_CARD_META[gameId];
    if (!meta) return true;
    const catMatch = arcadeCategory === 'all' || meta.cat === arcadeCategory;
    if (!catMatch) return false;
    const q = arcadeSearch.trim().toLowerCase();
    if (!q) return true;
    const def = ALL_GAMES.find((g) => g.id === gameId);
    const haystack = `${meta.search} ${def?.titleRo || ''} ${def?.titleEn || ''}`.toLowerCase();
    return haystack.includes(q);
  };

  const visibleGamesCount = (Object.keys(ARCADE_CARD_META) as Exclude<ActiveGame, 'hub'>[]).filter(isArcadeCardVisible).length;

  useEffect(() => {
    const unsub = subscribeGameSettings((settings) => {
      setGameSettings(settings);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    getGameAllTimeRecords().then((rec) => {
      if (rec) setAllTimeRecords(rec);
    });
  }, []);

  // Force scroll to top whenever entering or leaving an arcade game
  useEffect(() => {
    forceScrollToTop();
  }, [activeGame]);

  const handleTryLaunchGame = (gameId: ActiveGame | 'duel', titleRo: string, titleEn: string) => {
    sounds.playClick();
    const open = isGameOpen(gameSettings, gameId);
    if (!open) {
      sounds.playWrong();
      setLockedModalInfo({
        id: gameId,
        title: lang === 'en' ? titleEn : titleRo,
      });
      return;
    }
    forceScrollToTop();
    if (gameId === 'duel') {
      onOpenDuel?.();
    } else {
      setActiveGame(gameId as ActiveGame);
    }
  };

  // Load High Scores
  const readHighScore = (key: string, fallbackKey?: string): number => {
    try {
      const main = Number(localStorage.getItem(key) || '0') || 0;
      if (!fallbackKey) return main;
      const fb = Number(localStorage.getItem(fallbackKey) || '0') || 0;
      return Math.max(main, fb);
    } catch {
      return 0;
    }
  };

  const typingHighScore = readHighScore('arkyedu_highscore_typing');
  const mouseHighScore = readHighScore('arkyedu_highscore_mouse');
  const mouseV2HighScore = readHighScore('arkyedu_highscore_mouse_v2');
  const game2048HighScore = readHighScore('arkyedu_highscore_2048');
  const cyberHighScore = readHighScore('arkyedu_highscore_cyber');
  const filesHighScore = readHighScore('arkyedu_highscore_files');
  const binaryFactoryHighScore = readHighScore('arkyedu_highscore_binary_factory');
  const mazeHighScore = readHighScore('arkyedu_highscore_maze');
  const firewallHighScore = readHighScore('arkyedu_highscore_firewall');
  const pcBuilderHighScore = readHighScore('arkyedu_highscore_pcbuilder');
  const rgbHighScore = readHighScore('arkyedu_highscore_rgb_pixels');
  const byteSliderHighScore = readHighScore('arkyedu_highscore_byte_slider');
  const fileDropHighScore = readHighScore('arkyedu_highscore_file_drop');
  const virusSweeperHighScore = readHighScore('arkyedu_highscore_virus_sweeper');
  const cyberDinoHighScore = readHighScore('arkyedu_highscore_cyber_dino');
  const redstoneLabHighScore = readHighScore('arkyedu_highscore_redstone_lab');
  const voxelArchitectHighScore = readHighScore('arkyedu_highscore_voxel_architect');
  const robloxClickerHighScore = readHighScore('arkyedu_highscore_roblox_clicker');
  const pageCraftHighScore = readHighScore('arkyedu_highscore_page_craft');
  const hackerDefenseHighScore = readHighScore('arkyedu_highscore_duel_hacker_defense', 'arkyedu_highscore_hacker_defense');
  const cyberSnakeHighScore = readHighScore('arkyedu_highscore_cyber_snake');
  const circuitMasterHighScore = readHighScore('arkyedu_highscore_circuit_master');
  const cyberInvadersHighScore = readHighScore('arkyedu_highscore_cyber_invaders');
  const cyberPacmanHighScore = readHighScore('arkyedu_highscore_cyber_pacman');
  const cyberArkanoidHighScore = readHighScore('arkyedu_highscore_cyber_arkanoid');
  const cyberFroggerHighScore = readHighScore('arkyedu_highscore_cyber_frogger');
  const cyberSokobanHighScore = readHighScore('arkyedu_highscore_cyber_sokoban');
  const cyberAsteroidsHighScore = readHighScore('arkyedu_highscore_cyber_asteroids');
  const viceLeonidaHighScore = readHighScore('arkyedu_highscore_vice_leonida');
  const viceLeonidaWorldHighScore = readHighScore('arkyedu_highscore_vice_leonida_world');
  const viceLeonidaClickerHighScore = readHighScore('arkyedu_highscore_vice_leonida_clicker');
  const aiSwarmHighScore = readHighScore('arkyedu_highscore_ai_swarm_survivors');
  const doomsdayProtocolHighScore = readHighScore('arkyedu_highscore_doomsday_protocol');
  const nexusDefenseHighScore = readHighScore('arkyedu_highscore_nexus_defense_td');
  const cyberPulseDashHighScore = readHighScore('arkyedu_highscore_cyber_pulse_dash');
  const cyberDashBeatWaveHighScore = readHighScore('arkyedu_highscore_cyber_dash_beat_wave');
  const battleworldIncursionHighScore = readHighScore('arkyedu_highscore_battleworld_incursion');
  const whatIsMillionaireHighScore = readHighScore('arkyedu_highscore_what_is_millionaire');
  const realOrAiHighScore = readHighScore('arkyedu_highscore_real_or_ai');
  const bacOjiPredictorHighScore = readHighScore('arkyedu_highscore_bac_oji_predictor');
  const phishShieldHighScore = readHighScore('arkyedu_highscore_phish_shield_2027');

  const avatar = (() => {
    try {
      return localStorage.getItem('arkyedu_student_avatar') || '🎓';
    } catch {
      return '🎓';
    }
  })();

  // Intercept locked game if active
  if (activeGame !== 'hub' && !isGameOpen(gameSettings, activeGame)) {
    const gameDef = ALL_GAMES.find((g) => g.id === activeGame);
    const title = gameDef ? (lang === 'en' ? gameDef.titleEn : gameDef.titleRo) : 'Mini-Joc';
    return (
      <div className="flex flex-col items-center justify-center p-6 min-h-[50vh] text-center">
        <div className="max-w-md w-full bg-slate-900 border-2 border-rose-500/50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center justify-center text-rose-400 mx-auto mb-3 shadow-lg">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-white font-heading">
            {title}
          </h2>
          <p className="text-xs text-rose-300 font-mono mt-1 font-bold">
            {lang === 'en' ? 'This game is currently locked by the teacher' : 'Acest joc este închis de profesor'}
          </p>
          <div className="my-4 p-4 rounded-2xl bg-slate-950/90 border border-indigo-500/30 text-xs text-slate-300 text-left">
            <p className="font-semibold text-indigo-300 mb-1">
              {lang === 'en' ? 'Teacher Announcement:' : 'Mesajul Profesorului:'}
            </p>
            <p className="italic text-slate-200">
              "{gameSettings.customMessage}"
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setActiveGame('hub');
              }}
              className="w-full min-h-[40px] py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs cursor-pointer flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{lang === 'en' ? 'Back to Mini-Games Catalog' : 'Înapoi la Mini-Jocuri'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setLockedModalInfo({
                  id: activeGame,
                  title,
                });
              }}
              className="w-full min-h-[40px] py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs cursor-pointer"
            >
              {lang === 'en' ? 'Request Unlock 🙋‍♂️' : 'Solicită Deschiderea Jocului 🙋‍♂️'}
            </button>
          </div>
        </div>
        <GameLockedModal
          isOpen={!!lockedModalInfo}
          onClose={() => setLockedModalInfo(null)}
          gameId={lockedModalInfo?.id || ''}
          gameTitle={lockedModalInfo?.title || ''}
          studentName={studentName}
          customMessage={gameSettings.customMessage}
        />
      </div>
    );
  }

  if (activeGame === 'phish_shield_2027') {
    return (
      <PhishShield2027Game
        lang={lang}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'bac_oji_predictor') {
    return (
      <BacOjiPredictorGame
        studentName={studentName || 'Elev Informatică'}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'real_or_ai') {
    return (
      <RealOrAiGame
        studentName={studentName || 'Detectiv Forensic'}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'what_is_millionaire') {
    return (
      <WhatIsMillionaireGame
        studentName={studentName || 'Elev TIC'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'battleworld_incursion') {
    return (
      <BattleworldIncursionGame
        studentName={studentName || 'Multiverse Agent'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_dash_beat_wave') {
    return (
      <CyberDashBeatWaveGame
        studentName={studentName || 'Beat Runner'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_pulse_dash') {
    return (
      <CyberPulseDashGame
        studentName={studentName || 'Pulse Runner'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'nexus_defense_td') {
    return (
      <NexusDefenseTDGame
        studentName={studentName || 'Cyber Commander'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'doomsday_protocol') {
    return (
      <DoomsdayProtocolGame
        studentName={studentName || 'Quantum Engineer'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'ai_swarm_survivors') {
    return (
      <AiSwarmSurvivorsGame
        studentName={studentName || 'Cyber Cadet'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'vice_leonida_clicker') {
    return (
      <ViceLeonidaClickerGame
        studentName={studentName || 'Leonida Boss'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'vice_leonida_world') {
    return (
      <ViceLeonidaOpenWorld
        studentName={studentName || 'Leonida Explorer'}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'vice_leonida') {
    return (
      <ViceLeonidaCyberRun
        studentName={studentName || 'Leonida Courier'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_asteroids') {
    return (
      <CyberAsteroidsGame
        studentName={studentName || 'Vector Pilot'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_sokoban') {
    return (
      <CyberSokobanGame
        studentName={studentName || 'Arky-Bot'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_frogger') {
    return (
      <CyberFroggerGame
        studentName={studentName || 'Bit Frog'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_arkanoid') {
    return (
      <CyberArkanoidGame
        studentName={studentName || 'Cyber Breaker'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_pacman') {
    return (
      <CyberPacmanGame
        studentName={studentName || 'Cyber Chomp'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_invaders') {
    return (
      <CyberInvadersGame
        studentName={studentName || 'Pilot Arky'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'circuit_master') {
    return (
      <CircuitMasterGame
        studentName={studentName || 'Inginer Hardware'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_snake') {
    return (
      <CyberSnakeGame
        studentName={studentName || 'Programator TIC'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'hacker_defense') {
    return (
      <HackerDefenderDuelGame
        studentName={studentName || 'Agent Securitate'}
        studentAvatar={avatar}
        onBack={() => setActiveGame('hub')}
        onBackToLobby={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'page_craft') {
    return (
      <PageCraftArcadeGame
        onBack={() => setActiveGame('hub')}
        studentName={studentName}
      />
    );
  }

  if (activeGame === 'roblox_clicker') {
    return (
      <RobloxClickerDuelGame
        onBack={() => setActiveGame('hub')}
        studentName={studentName || 'Elev Robloxian'}
        studentAvatar={avatar}
      />
    );
  }

  if (activeGame === 'voxel_architect') {
    return (
      <MinecraftVoxelArchitect
        onBack={() => setActiveGame('hub')}
        studentName={studentName}
      />
    );
  }

  if (activeGame === 'redstone_lab') {
    return (
      <RedstoneLogicLab
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'cyber_dino') {
    return (
      <CyberDinoRunner
        onBack={() => setActiveGame('hub')}
        studentName={studentName}
      />
    );
  }

  if (activeGame === 'typing') {
    return <TypingGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'mouse') {
    return <MouseAgilityGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'mouse_v2') {
    return <MouseAgilityV2Game onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === '2048') {
    return <Game2048Binary onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'pcbuilder') {
    return <PCBuilderGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'rgb_pixel') {
    return <RGBPixelMasterGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'byte_slider') {
    return <ByteSliderGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'file_drop') {
    return <FileDropGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'virus_sweeper') {
    return <VirusSweeperGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'detective') {
    return <CyberSafeDetective onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'files') {
    return <FileOrganizerGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'binary_factory') {
    return <BinaryFactoryGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'maze') {
    return <AlgorithmMazeGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  if (activeGame === 'firewall') {
    return <FirewallDefenderGame onBack={() => setActiveGame('hub')} studentName={studentName} />;
  }

  const renderGameActionButton = (
    gameId: ActiveGame,
    titleRo: string,
    titleEn: string,
    actionLabelRo: string,
    actionLabelEn: string,
    bgClass: string,
    buttonId?: string
  ) => {
    const isOpen = isGameOpen(gameSettings, gameId);
    if (!isOpen) {
      return (
        <button
          id={buttonId}
          type="button"
          onClick={() => handleTryLaunchGame(gameId, titleRo, titleEn)}
          className="min-h-[38px] px-3.5 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-500/40 text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-rose-900/30 cursor-pointer active:scale-95 shrink-0"
          title={lang === 'en' ? 'Game locked by teacher' : 'Joc închis de profesor'}
        >
          <Lock className="w-3.5 h-3.5 text-rose-400" />
          <span>{lang === 'en' ? 'Locked' : 'Joc Închis'}</span>
        </button>
      );
    }
    return (
      <button
        id={buttonId}
        type="button"
        onClick={() => handleTryLaunchGame(gameId, titleRo, titleEn)}
        className={`min-h-[38px] px-3.5 py-2 rounded-xl ${bgClass} text-white text-xs font-bold transition flex items-center gap-1.5 shadow-lg cursor-pointer active:scale-95 shrink-0`}
      >
        <span>{lang === 'en' ? actionLabelEn : actionLabelRo}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    );
  };

  const renderCardLockBadge = (gameId: string) => {
    const isOpen = isGameOpen(gameSettings, gameId);
    if (isOpen) return null;
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold border border-rose-500/40 whitespace-nowrap shrink-0">
        <Lock className="w-3 h-3 text-rose-400 shrink-0" />
        <span>{lang === 'en' ? 'Locked' : 'Închis de Profesor'}</span>
      </span>
    );
  };

  const renderScoreBadges = (gameKey: string, localScore: number, unit = 'pts') => {
    const record =
      allTimeRecords[gameKey] ||
      allTimeRecords[gameKey.replace('game', '')] ||
      allTimeRecords['game' + gameKey];

    const activeStudent = getActiveStudent();
    const sScores = activeStudent?.arcadeScores as unknown as Record<string, number> | undefined;
    const studentCloudScore = sScores
      ? sScores[gameKey] ||
        (gameKey === 'game2048' ? sScores['2048'] : 0) ||
        (gameKey === 'detective' ? sScores['cyber'] : 0) ||
        (gameKey === 'rgb_pixel' ? sScores['rgb_pixels'] : 0) || 0
      : 0;
    const effectivePB = Math.max(localScore, studentCloudScore);

    return (
      <div className="flex flex-col items-end gap-1 shrink-0 tabular-nums">
        {/* Personal Best */}
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300 shadow-sm"
          title={lang === 'en' ? 'Your Personal Best Score' : 'Recordul tău personal pe acest joc'}
        >
          <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="text-[10px] text-slate-400 font-bold uppercase">{lang === 'en' ? 'PB:' : 'Tu:'}</span>
          <span className="font-bold text-white tabular-nums">{effectivePB.toLocaleString()} {unit}</span>
        </div>

        {/* System High Score Record & Record Holder */}
        <div
          className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-950/50 border border-amber-500/40 text-[10px] font-mono text-amber-300 shadow-sm max-w-[140px] xs:max-w-[175px] sm:max-w-[200px]"
          title={lang === 'en' ? 'All-Time System High Score Record' : 'Recordul absolut din sistem pe acest joc'}
        >
          <Crown className="w-3 h-3 text-amber-400 shrink-0" />
          {record && record.bestScore > 0 ? (
            <span className="truncate">
              <span className="font-bold text-amber-200 tabular-nums">{record.bestScore.toLocaleString()}</span>
              <span className="text-amber-400/70 mx-1">•</span>
              <span className="text-amber-100 font-medium">{record.holderAvatar || '👤'} {record.holderName}</span>
            </span>
          ) : (
            <span className="text-amber-300/80 italic">{lang === 'en' ? 'Record: Be 1st!' : 'Record: Fii primul!'}</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-5 sm:gap-8 pb-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/70 to-slate-900 border-2 border-indigo-500/30 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-2xl">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-0"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  onBackToCatalog();
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{lang === 'en' ? 'Back to Missions' : 'Înapoi la Cursuri'}</span>
              </button>

              <div className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30 whitespace-nowrap">
                <Gamepad2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{lang === 'en' ? 'ArkyLab Arcade' : 'Laboratorul Arcade ArkyLab'}</span>
              </div>

              {onOpenDuel && (
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    onOpenDuel();
                  }}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white border border-rose-400 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-lg shadow-rose-600/30 whitespace-nowrap"
                >
                  <Swords className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{lang === 'en' ? 'Duel Arena 1v1' : 'Arena Duel 1v1'}</span>
                </button>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight text-balance">
              {lang === 'en' ? 'Digital Agility & Logic Mini-Games' : 'Mini-Jocuri Educative & Antrenament TIC'}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-2.5">
              {lang === 'en'
                ? 'Enhance your typing speed, mouse accuracy, and binary thinking with fast-paced educational challenges!'
                : 'Dezvoltă-ți viteza la tastatură, precizia cu mouse-ul și gândirea logică binară prin jocuri rapide și antrenante!'}
            </p>
          </div>

          {/* Student Status Card */}
          <div className="w-full md:w-auto bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-4 flex items-center gap-3.5 shadow-xl shrink-0 backdrop-blur">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl shadow shrink-0">
              {avatar}
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-mono text-indigo-300">
                {lang === 'en' ? 'Player Profile' : 'Profil Jucător'}
              </div>
              <div className="text-sm font-black text-white font-heading truncate">
                {studentName || (lang === 'en' ? 'Guest Cadet' : 'Elev Neînregistrat')}
              </div>
              <div className="text-[11px] text-emerald-400 font-mono mt-0.5 tabular-nums">
                {ALL_GAMES.filter((g) => g.id !== 'duel' && isGameOpen(gameSettings, g.id)).length} / {ALL_GAMES.filter((g) => g.id !== 'duel').length} {lang === 'en' ? 'Games Open' : 'Jocuri Deschise'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs + Search Strip */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 lg:pb-0">
          {(
            [
              { id: 'all', ro: '🎮 Toate (38)', en: '🎮 All (38)' },
              { id: 'retro', ro: '🕹️ Retro Arcade (7)', en: '🕹️ Retro Arcade (7)' },
              { id: 'logic', ro: '🧠 Logică & Cod (7)', en: '🧠 Logic & Code (7)' },
              { id: 'cyber', ro: '🛡️ Cyber & Hardware (14)', en: '🛡️ Cyber & Hardware (14)' },
              { id: 'agility', ro: '⚡ Viteză & Ritm (10)', en: '⚡ Agility & Rhythm (10)' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                sounds.playClick();
                setArcadeCategory(cat.id);
              }}
              className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                arcadeCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              {lang === 'en' ? cat.en : cat.ro}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={arcadeSearch}
            onChange={(e) => setArcadeSearch(e.target.value)}
            placeholder={lang === 'en' ? 'Search mini-game (e.g. GTA 6, Pac-Man)...' : 'Caută un mini-joc (ex: GTA 6, Pac-Man)...'}
            className="w-full min-h-[40px] pl-9 pr-9 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 text-xs text-white placeholder-slate-500 outline-none transition"
          />
          {arcadeSearch && (
            <button
              type="button"
              onClick={() => setArcadeSearch('')}
              aria-label={lang === 'en' ? 'Clear search' : 'Șterge căutarea'}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Mini-Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {/* Newest Flagship 2026 Forensic Lab: Real sau AI? */}
        {isArcadeCardVisible('real_or_ai') && (
        <div className={`bg-gradient-to-br from-slate-900 via-teal-950/35 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'real_or_ai') ? 'border-teal-400/75 hover:border-teal-300 shadow-teal-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 via-sky-500 to-indigo-500 border border-teal-300/40 flex items-center justify-center text-slate-950 shadow-lg shadow-teal-500/25 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🔍</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('real_or_ai')}
                {renderScoreBadges('real_or_ai', realOrAiHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono">
              <span className="font-black text-teal-300">
                {lang === 'en' ? 'NEW · FORENSIC LAB 2026' : 'NOU · LABORATOR 2026'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300 font-bold">
                {lang === 'en' ? '30 Cases · C2PA & SynthID' : '30 Cazuri · C2PA & SynthID'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-teal-300 transition-colors">
              {lang === 'en' ? 'Real or AI? Forensic Lab' : 'Real sau AI? Laborator Forensic'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Spot deepfake clues, LLM essays, hallucinated code, cloned voice spectrograms, phishing traps & EU AI Act Art. 50 rules. Includes 2× zoom loupe, C2PA/SynthID toolkit & fair 3,000 XP cap.'
                : 'Identifică deepfake-uri, texte LLM, cod halucinat, spectrograme vocale, fraude phishing și regulile EU AI Act Art. 50. Cu lupă 2×, trusă C2PA/SynthID, Blitz 60s și max 3.000 XP echitabil!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-teal-300 font-mono font-bold">Cloud Save · Max 3.000 XP</span>
              <a
                href={lang === 'en' ? '/arcade/real-sau-ai/en/' : '/arcade/real-sau-ai/'}
                className="text-[10px] font-mono text-sky-300 hover:text-sky-200 underline underline-offset-2"
              >
                {lang === 'en' ? '30 Cases & 2026 Standards Guide →' : 'Ghid 30 Cazuri & C2PA / SynthID →'}
              </a>
            </div>
            {renderGameActionButton(
              'real_or_ai',
              'Real sau AI? Laborator Forensic',
              'Real or AI? Forensic Lab',
              'Joacă Real sau AI? 🔍',
              'Play Real or AI? 🔍',
              'bg-gradient-to-r from-teal-400 via-sky-400 to-amber-400 hover:from-teal-300 hover:to-amber-300 text-slate-950 shadow-teal-500/20'
            )}
          </div>
        </div>
        )}

        {/* Flagship TV Quiz: Milionarul TIC: Ce este X? */}
        {isArcadeCardVisible('what_is_millionaire') && (
        <div className={`bg-gradient-to-br from-slate-900 via-amber-950/40 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'what_is_millionaire') ? 'border-amber-400/80 hover:border-amber-300 shadow-amber-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 border border-amber-300/50 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">💰</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('what_is_millionaire')}
                {renderScoreBadges('what_is_millionaire', whatIsMillionaireHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono">
              <span className="font-black text-amber-300">
                {lang === 'en' ? 'NEW · TV SHOW QUIZ' : 'NOU · SHOW TV QUIZ'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-sky-300 font-bold">
                {lang === 'en' ? '45 "What is X?" Q&As' : '45 Întrebări „Ce este X?”'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-amber-300 transition-colors">
              {lang === 'en' ? 'Tech Millionaire: What Is X? 💰' : 'Milionarul TIC: Ce este X? 💰'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Who Wants to Be a Millionaire meets Computer Science: 63 randomized progressive "What is an IP / Algorithm / IoT / LLM?" questions, live countdown bar, 4 lifelines & instant simple explanations!'
                : 'Format Vreau să fiu Milionar cu 63 de întrebări progresive „Ce este un algoritm / IP / IoT / AI?”, 4 variante, bară de timp jos, 4 ajutoare, Enciclopedie și explicație simplă după fiecare răspuns!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-amber-300 font-mono font-bold">Cloud Save · Max 3.000 XP</span>
              <a
                href={lang === 'en' ? '/arcade/ce-este-milionar-tic/en/' : '/arcade/ce-este-milionar-tic/'}
                className="text-[10px] font-mono text-sky-300 hover:text-sky-200 underline underline-offset-2"
              >
                {lang === 'en' ? '63 "What Is X?" Study Guide →' : 'Ghid & 63 Răspunsuri Explicate →'}
              </a>
            </div>
            {renderGameActionButton(
              'what_is_millionaire',
              'Milionarul TIC: Ce este X?',
              'Tech Millionaire: What Is X?',
              'Joacă Milionarul TIC 💰',
              'Play Tech Millionaire 💰',
              'bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-amber-500/25'
            )}
          </div>
        </div>
        )}

        {/* Newest Flagship Avengers: Doomsday Edition: Battleworld Incursion */}
        {isArcadeCardVisible('battleworld_incursion') && (
        <div className={`bg-gradient-to-br from-slate-900 via-emerald-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'battleworld_incursion') ? 'border-emerald-400/80 hover:border-emerald-300 shadow-emerald-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-sky-500 border border-emerald-300/50 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">⚔️</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('battleworld_incursion')}
                {renderScoreBadges('battleworld_incursion', battleworldIncursionHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono">
              <span className="font-black text-emerald-300">
                {lang === 'en' ? 'NEW · DOOMSDAY 2026' : 'NOU · DOOMSDAY 2026'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300 font-bold">
                {lang === 'en' ? '3-Hero Squad & Endless' : 'Echipă 3 Eroi & Endless'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors">
              Battleworld: Doomsday Incursion ⚔️
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Avengers: Doomsday inspired tactical arena: switch 3 multiverse heroes (Earth-828, X-Mansion & 616), fight Victor Prime across 5 sectors + Endless & shatter Boss Shields with H.E.R.B.I.E. Tech Overrides!'
                : 'Arenă tactică inspirată de Avengers: Doomsday (Dec 2026): controlează 3 eroi din Earth-828, X-Mansion & 616 pe 5 sectoare + Endless și sparge scuturile lui Victor cu H.E.R.B.I.E. Tech Override!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-emerald-300 font-mono font-bold">Cloud Save · Max 3.000 XP</span>
              <a
                href={lang === 'en' ? '/arcade/battleworld-incursion/en/' : '/arcade/battleworld-incursion/'}
                className="text-[10px] font-mono text-sky-300 hover:text-sky-200 underline underline-offset-2"
              >
                {lang === 'en' ? 'Squad & Sectors Guide →' : 'Ghid Eroi & Sectoare →'}
              </a>
            </div>
            {renderGameActionButton(
              'battleworld_incursion',
              'Battleworld: Doomsday Incursion',
              'Battleworld: Doomsday Incursion',
              'Intră în Battleworld ⚔️',
              'Enter Battleworld ⚔️',
              'bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 shadow-emerald-500/25'
            )}
          </div>
        </div>
        )}

        {/* Newest Flagship Rhythm & Gravity Obby: Cyber Dash: Beat Wave */}
        {isArcadeCardVisible('cyber_dash_beat_wave') && (
        <div className={`bg-gradient-to-br from-slate-900 via-cyan-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_dash_beat_wave') ? 'border-cyan-400/80 hover:border-cyan-300 shadow-cyan-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-teal-500 to-emerald-500 border border-cyan-300/50 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🌊</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_dash_beat_wave')}
                {renderScoreBadges('cyber_dash_beat_wave', cyberDashBeatWaveHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono">
              <span className="font-black text-cyan-300">
                {lang === 'en' ? 'NEW · RHYTHM & OBBY' : 'NOU · RITM & OBBY'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300 font-bold">
                {lang === 'en' ? '6 Stages & Endless' : '6 Nivele & Endless'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-cyan-300 transition-colors">
              Cyber Dash: Beat Wave 🌊
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'One-tap Geometry Dash × Roblox Obby runner synced to Web Audio beats: morph Cube, Ship, Wave 45°, Ball & UFO with gravity flips, laser towers, Practice Mode & Garage!'
                : 'Gameplay ultra-rapid stil Geometry Dash × Roblox Obby sincronizat pe beat Web Audio: Cub, Navă, Wave 45°, Ball & UFO, gravitație inversă, lasere Obby & Practice Mode!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-cyan-300 font-mono font-bold">Cloud Save · Max 3.000 XP</span>
              <a
                href={lang === 'en' ? '/arcade/cyber-dash-beat-wave/en/' : '/arcade/cyber-dash-beat-wave/'}
                className="text-[10px] font-mono text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
              >
                {lang === 'en' ? 'Stages & Synth Guide →' : 'Ghid Nivele & Beat Wave →'}
              </a>
            </div>
            {renderGameActionButton(
              'cyber_dash_beat_wave',
              'Cyber Dash: Beat Wave',
              'Cyber Dash: Beat Wave',
              'Pornește Beat Wave 🌊',
              'Play Beat Wave 🌊',
              'bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-cyan-500/25'
            )}
          </div>
        </div>
        )}

        {/* Newest Flagship Rhythm Platformer: Cyber Pulse Dash */}
        {isArcadeCardVisible('cyber_pulse_dash') && (
        <div className={`bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_pulse_dash') ? 'border-cyan-400/80 hover:border-cyan-300 shadow-cyan-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-rose-500 border border-cyan-300/50 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">⚡</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_pulse_dash')}
                {renderScoreBadges('cyber_pulse_dash', cyberPulseDashHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono">
              <span className="font-black text-cyan-300">
                {lang === 'en' ? 'NEW · RHYTHM DASH' : 'NOU · RITM & LOGICĂ'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300 font-bold">
                {lang === 'en' ? '5 Tracks & Endless' : '5 Nivele & Endless'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-cyan-300 transition-colors">
              Cyber Pulse Dash ⚡
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'BPM-synced Geometry Dash style runner: morph Cube, Ship, 45° Wave & UFO, solve Boolean gates mid-flight, practice with checkpoints & unlock Skins!'
                : 'Platformer ritmic stil Geometry Dash: schimbă Cub, Navă, Wave 45° & UFO, alege Porți Boolene în zbor, Checkpoints de antrenament & Garaj de Skinuri!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-cyan-300 font-mono font-bold">Cloud Save · Max 3.000 XP</span>
              <a
                href={lang === 'en' ? '/arcade/cyber-pulse-dash/en/' : '/arcade/cyber-pulse-dash/'}
                className="text-[10px] font-mono text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
              >
                {lang === 'en' ? 'Tracks & Physics Guide →' : 'Ghid Nivele & Vehicule →'}
              </a>
            </div>
            {renderGameActionButton(
              'cyber_pulse_dash',
              'Cyber Pulse Dash',
              'Cyber Pulse Dash',
              'Intră în Ritm ⚡',
              'Play Rhythm Dash ⚡',
              'bg-gradient-to-r from-cyan-500 via-indigo-500 to-rose-500 hover:from-cyan-400 hover:to-rose-400 shadow-cyan-500/25'
            )}
          </div>
        </div>
        )}

        {/* Newest Flagship Tower Defense: Nexus Defense TD */}
        {isArcadeCardVisible('nexus_defense_td') && (
        <div className={`bg-gradient-to-br from-slate-900 via-cyan-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'nexus_defense_td') ? 'border-cyan-400/80 hover:border-cyan-300 shadow-cyan-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-purple-500 border border-cyan-300/50 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🗼</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('nexus_defense_td')}
                {renderScoreBadges('nexus_defense_td', nexusDefenseHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono">
              <span className="font-black text-cyan-300">
                {lang === 'en' ? 'NEW · TOWER DEFENSE' : 'NOU · TOWER DEFENSE'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300 font-bold">
                {lang === 'en' ? '3 Maps & Endless' : '3 Hărți & Endless'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-cyan-300 transition-colors">
              Nexus Defense TD 🗼
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Tactical Roblox TDS / Bloons TD style: build & upgrade Firewall Laser, Cryo-Cooler, Antivirus Sniper, Regex Trap & Quantum Beam across 3 maps + Endless vs DDoS Bosses!'
                : 'Strategie stil Roblox TDS / Bloons TD: construiește & upgradează Firewall Laser, Cryo-Cooler, Antivirus Sniper, Regex Trap & Quantum Beam pe 3 hărți + Mod Endless!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-cyan-300 font-mono font-bold">Cloud Save · Max 3.000 XP</span>
              <a
                href={lang === 'en' ? '/arcade/nexus-defense-td/en/' : '/arcade/nexus-defense-td/'}
                className="text-[10px] font-mono text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
              >
                {lang === 'en' ? 'Towers & Maps Guide →' : 'Ghid Turele & Hărți →'}
              </a>
            </div>
            {renderGameActionButton(
              'nexus_defense_td',
              'Nexus Defense TD',
              'Nexus Defense TD',
              'Apără Nucleul 🗼',
              'Defend Nexus 🗼',
              'bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-cyan-500/25'
            )}
          </div>
        </div>
        )}

        {/* Position #7: PhishShield 2027: AI Attacks, Vishing & Inbox */}
        {isArcadeCardVisible('phish_shield_2027') && (
        <div className={`bg-gradient-to-br from-slate-900 via-teal-950/35 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'phish_shield_2027') ? 'border-teal-400/75 hover:border-teal-300 shadow-teal-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-sky-600 border border-teal-300/40 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('phish_shield_2027')}
                {renderScoreBadges('phish_shield_2027', phishShieldHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono text-slate-400">
              <span className="font-bold text-teal-300">
                {lang === 'en' ? 'NEW · CYBER 2027' : 'NOU · CYBER 2027'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? '24 Live Scenarios' : '24 Scenarii Reale'}</span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-teal-300 transition-colors">
              PhishShield 2027: {lang === 'en' ? 'AI Attacks & Vishing' : 'Atacuri AI & Vishing'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Interactive SOC inbox, SMS, QR & AI voice-call simulator: inspect SPF/DKIM headers, decode hidden URLs, flag cloned voices, and stop real DNSC-style scams without blocking legit messages.'
                : 'Simulator interactiv de inbox, SMS, QR & apeluri vocale AI: inspectează SPF/DKIM, decodează linkuri mascate, prinde clone vocale și aplică protocolul DNSC fără alarme false.'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-teal-300 font-mono font-bold">
                {lang === 'en' ? '4 Modes · Max 3,000 XP' : '4 Moduri · Max 3.000 XP'}
              </span>
              <a
                href={lang === 'en' ? '/arcade/phishing-ai-2027/en/' : '/arcade/phishing-ai-2027/'}
                className="text-[10px] font-mono text-sky-300 hover:text-sky-200 underline underline-offset-2"
              >
                {lang === 'en' ? 'DNSC Guide & 24 Threats →' : 'Ghid DNSC & 24 Amenințări →'}
              </a>
            </div>
            {renderGameActionButton(
              'phish_shield_2027',
              'PhishShield 2027: Atacuri AI & Vishing',
              'PhishShield 2027: AI Attacks & Vishing',
              'Pornește Scutul',
              'Launch Shield',
              'bg-gradient-to-r from-teal-500 to-sky-500 hover:from-teal-400 hover:to-sky-400 shadow-teal-500/20'
            )}
          </div>
        </div>
        )}

        {/* Newest Flagship Clicker: Doomsday Protocol: Multiverse Core */}
        {isArcadeCardVisible('doomsday_protocol') && (
        <div className={`bg-gradient-to-br from-slate-900 via-emerald-950/45 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'doomsday_protocol') ? 'border-emerald-400/80 hover:border-emerald-300 shadow-emerald-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-amber-500 border border-emerald-300/50 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">⚛️</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('doomsday_protocol')}
                {renderScoreBadges('doomsday_protocol', doomsdayProtocolHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-emerald-300">
                {lang === 'en' ? 'NEW · DOOMSDAY CLICKER' : 'NOU · CLICKER DOOMSDAY'}
              </span>
              <span className="text-[10px] font-mono text-cyan-300 font-bold">
                {lang === 'en' ? '8 SECTORS · LINUX & LOGIC' : '8 SECTOARE · LINUX & LOGICĂ'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors">
              Doomsday Protocol: Multiverse Core ⚛️
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Quantum Reactor Clicker & Cyber Defense: scale 10 Hardware/Bot/6G units, patch Firewall breaches, defeat 60s Bosses via Linux commands, build Hero Armor & sync Cloud Save!'
                : 'Clicker Cuantic & Cyber Defense: crește 10 unități Hardware/Boți/6G, închide breșe Firewall, înfruntă Boși la 60s din Terminal Linux, asamblează Armura & salvează în Cloud!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-emerald-300 font-mono font-bold">⚛️ Fair Rank · Multiverse Reset</span>
              <a
                href={lang === 'en' ? '/arcade/doomsday-protocol/en/' : '/arcade/doomsday-protocol/'}
                className="text-[10px] font-mono text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
              >
                {lang === 'en' ? 'Strategy Guide & Tech Tree →' : 'Ghid Strategic & Arbore TIC →'}
              </a>
            </div>
            {renderGameActionButton(
              'doomsday_protocol',
              'Doomsday Protocol: Multiverse Core',
              'Doomsday Protocol: Multiverse Core',
              'Pornește Reactorul ⚛️',
              'Launch Reactor ⚛️',
              'bg-gradient-to-r from-emerald-500 via-cyan-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 shadow-emerald-500/25'
            )}
          </div>
        </div>
        )}

        {/* Flagship Clicker: Vice Leonida: Cyber Syndicate Clicker */}
        {isArcadeCardVisible('vice_leonida_clicker') && (
        <div className={`bg-gradient-to-br from-slate-900 via-fuchsia-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'vice_leonida_clicker') ? 'border-fuchsia-400/80 hover:border-fuchsia-300 shadow-fuchsia-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500 via-pink-500 to-cyan-500 border border-fuchsia-300/50 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">💎</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('vice_leonida_clicker')}
                {renderScoreBadges('vice_leonida_clicker', viceLeonidaClickerHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-fuchsia-500/20 text-fuchsia-300 text-[10px] font-mono font-black uppercase tracking-wider border border-fuchsia-400/30">
                {lang === 'en' ? 'NEW 🔥 GTA 6 CLICKER' : 'NOU 🔥 CLICKER GTA 6'}
              </span>
              <span className="text-[10px] font-mono text-cyan-300 font-bold">
                {lang === 'en' ? '12 DISTRICTS · CLOUD SAVE' : '12 NIVELE · SALVARE CLOUD'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-fuchsia-300 transition-colors">
              Vice Leonida: Cyber Syndicate 💎⚡
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Deep single-player GTA 6 Tech Clicker: conquer 12 Leonida districts, scale GPU botnets, train Lucia & Jason, survive VCPD Heat, Prestige & sync your empire to Cloud!'
                : 'Clicker strategic GTA 6 single-player super complex: 12 districte din Leonida, botnet GPU, echipaj Lucia & Jason, VCPD Heat, Prestige și salvare în Cloud!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-fuchsia-300 font-mono font-bold">💎 Fair Rank · Endless Tech</span>
              <a
                href={lang === 'en' ? '/arcade/vice-leonida-clicker/en/' : '/arcade/vice-leonida-clicker/'}
                className="text-[10px] font-mono text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
              >
                {lang === 'en' ? 'Strategy Guide & 12 Districts →' : 'Ghid Strategic & 12 Districte →'}
              </a>
            </div>
            {renderGameActionButton(
              'vice_leonida_clicker',
              'Vice Leonida: Cyber Syndicate Clicker',
              'Vice Leonida: Cyber Syndicate Clicker',
              'Lansează Imperiul 💎',
              'Launch Syndicate 💎',
              'bg-gradient-to-r from-fuchsia-500 via-pink-500 to-cyan-500 hover:from-fuchsia-400 hover:to-cyan-400 shadow-fuchsia-500/25'
            )}
          </div>
        </div>
        )}

        {/* Flagship Game: AI Swarm Survivors: Rogue Protocol */}
        {isArcadeCardVisible('ai_swarm_survivors') && (
        <div className={`bg-gradient-to-br from-slate-900 via-cyan-950/45 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'ai_swarm_survivors') ? 'border-cyan-400/80 hover:border-cyan-300 shadow-cyan-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-fuchsia-600 border border-cyan-300/50 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🤖</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('ai_swarm_survivors')}
                {renderScoreBadges('ai_swarm_survivors', aiSwarmHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-black uppercase tracking-wider border border-cyan-400/30">
                {lang === 'en' ? 'NEW 🔥 ACTION ROGUELIKE' : 'NOU 🔥 ROGUELIKE ACȚIUNE'}
              </span>
              <span className="text-[10px] font-mono text-amber-300 font-bold">
                {lang === 'en' ? '6 WEAPONS · EVOLUTIONS' : '6 ARME · EVOLUȚII'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-cyan-300 transition-colors">
              {lang === 'en' ? 'AI Swarm Survivors: Rogue Protocol 🤖⚡' : 'AI Swarm Survivors: Rogue Protocol 🤖⚡'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Bullet-heaven action roguelike: choose 3 Cyber Agents & 3 Arenas, fire 6 auto-weapons, evolve synergies, Dash through Zero-Day Bosses, hack Terminals & upgrade Armory!'
                : 'Roguelike de acțiune tip Vampire Survivors: 3 Agenți & 3 Arene, 6 arme automate cu evoluții, Dash cu invulnerabilitate, Terminale de Hack și Boși Zero-Day!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-cyan-300 font-mono font-bold">⚡ Bullet-Heaven Protocol</span>
            {renderGameActionButton(
              'ai_swarm_survivors',
              'AI Swarm Survivors: Rogue Protocol',
              'AI Swarm Survivors: Rogue Protocol',
              'Intră în Arenă ⚡',
              'Deploy Agent ⚡',
              'bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 shadow-cyan-500/25'
            )}
          </div>
        </div>
        )}

        {/* Flagship Open-World Game: Vice Leonida: Open-World Story (GTA 6 Sandbox) */}
        {isArcadeCardVisible('vice_leonida_world') && (
        <div className={`bg-gradient-to-br from-slate-900 via-amber-950/35 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'vice_leonida_world') ? 'border-amber-400/80 hover:border-amber-300 shadow-amber-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-fuchsia-600 border border-amber-300/50 flex items-center justify-center text-white shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🗺️</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('vice_leonida_world')}
                {renderScoreBadges('vice_leonida_world', viceLeonidaWorldHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-mono font-black uppercase tracking-wider border border-amber-400/30">
                {lang === 'en' ? 'OPEN-WORLD 2D · GTA 6' : 'OPEN-WORLD 2D · GTA 6'}
              </span>
              <span className="text-[10px] font-mono text-cyan-300 font-bold">
                {lang === 'en' ? '6 DISTRICTS · 5 RIDES' : '6 REGIUNI · 5 VEHICULE'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-amber-300 transition-colors">
              {lang === 'en' ? 'Vice Leonida: Open-World Story 🗺️🚗' : 'Vice Leonida: Open-World Story 🗺️🚗'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Roam freely across all 6 State of Leonida regions! Enter/exit 5 vehicles (+ Airboat), escape 1★–5★ VCPD chases, customize in safehouses, and solve ICT story breaches!'
                : 'Explorează liber toate cele 6 regiuni din Leonida! Urci/cobori din 5 vehicule (+ Airboat), scapi de VCPD 1★–5★ și spargi misiuni TIC de poveste!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-amber-300 font-mono font-bold">🌆 Free-Roam Sandbox</span>
            {renderGameActionButton(
              'vice_leonida_world',
              'Vice Leonida: Open-World Story',
              'Vice Leonida: Open-World Story',
              'Explorează Orașul 🗺️',
              'Enter Open-World 🗺️',
              'bg-gradient-to-r from-amber-500 via-orange-500 to-fuchsia-600 hover:from-amber-400 hover:to-fuchsia-500 shadow-amber-500/25'
            )}
          </div>
        </div>
        )}

        {/* Featured Game: Vice Leonida VI: Cyber Runner (GTA 6 Tech Edition) */}
        {isArcadeCardVisible('vice_leonida') && (
        <div className={`bg-gradient-to-br from-slate-900 via-fuchsia-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'vice_leonida') ? 'border-fuchsia-400/80 hover:border-fuchsia-300 shadow-fuchsia-500/20' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-500 border border-fuchsia-300/50 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🌴</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('vice_leonida')}
                {renderScoreBadges('vice_leonida', viceLeonidaHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-fuchsia-500/20 text-fuchsia-300 text-[10px] font-mono font-black uppercase tracking-wider border border-fuchsia-400/30">
                {lang === 'en' ? 'NEW 🔥 GTA 6 TECH' : 'NOU 🔥 GTA 6 TECH'}
              </span>
              <span className="text-[10px] font-mono text-amber-300 font-bold">
                {lang === 'en' ? 'LUCIA & JASON · 4 SECTORS' : 'LUCIA & JASON · 4 SECTOARE'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-fuchsia-300 transition-colors">
              {lang === 'en' ? 'Vice Leonida VI: Cyber Runner 🌴⚡' : 'Vice Leonida VI: Cyber Runner 🌴⚡'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Swap live between Lucia & Jason across Vice Beach, Venetian Causeway, Port Gellhorn & Grassrivers Airboat while cracking Binary, Logic Gates & C++ Relay Vaults!'
                : 'Schimbă live între Lucia și Jason prin Vice Beach, Venetian Causeway, Port Gellhorn și Grassrivers (Airboat!), spărgând Relay Vaults cu Binar, Porți Logice și C++!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-fuchsia-300 font-mono font-bold">🌴 Leonida Cyber Grid</span>
            {renderGameActionButton(
              'vice_leonida',
              'Vice Leonida VI: Cyber Runner',
              'Vice Leonida VI: Cyber Runner',
              'Pornește Cursa 🌴',
              'Launch Run 🌴',
              'bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 hover:from-fuchsia-500 hover:to-amber-400 shadow-fuchsia-500/25'
            )}
          </div>
        </div>
        )}

        {/* Featured Game: Cyber Asteroids (NEW 1979 Vector Space Shooter) */}
        {isArcadeCardVisible('cyber_asteroids') && (
        <div className={`bg-gradient-to-br from-slate-900 via-sky-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_asteroids') ? 'border-sky-400/80 hover:border-sky-300 shadow-sky-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 via-cyan-500 to-indigo-600 border border-sky-300/50 flex items-center justify-center text-white shadow-lg shadow-sky-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">☄️</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_asteroids')}
                {renderScoreBadges('cyber_asteroids', cyberAsteroidsHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-400/20 text-sky-300 text-[10px] font-mono font-black uppercase tracking-wider border border-sky-400/30">
                {lang === 'en' ? 'NEW 🔥 ASTEROIDS 1979' : 'NOU 🔥 ASTEROIDS 1979'}
              </span>
              <span className="text-[10px] font-mono text-cyan-300 font-bold">
                {lang === 'en' ? '3 SHIPS · BOSS · 5 POWER-UPS' : '3 NAVE · BOSS · 5 POWER-UP-URI'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-sky-300 transition-colors">
              {lang === 'en' ? 'Cyber Asteroids: Vector Command ☄️🚀' : 'Cyber Asteroids: Reactorul Vectorial ☄️🚀'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Pilot 3 vector starships in 360° toroidal space: shatter asteroids with Newtonian inertia, trigger Hyperspace, battle UFOs & Dreadnought Bosses!'
                : 'Pilotează 3 nave vectoriale în spațiu toroidal 360°: sparge asteroizi cu inerție newtoniană, activează Hiper-Saltul și distruge OZN-uri & Boss Dreadnought!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-sky-300 font-mono font-bold">🚀 1979 Vector Classic</span>
            {renderGameActionButton(
              'cyber_asteroids',
              'Cyber Asteroids: Reactorul Vectorial',
              'Cyber Asteroids: Vector Command',
              'Decolează 🚀',
              'Launch Ship 🚀',
              'bg-gradient-to-r from-sky-500 via-cyan-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-sky-500/25'
            )}
          </div>
        </div>
        )}

        {/* Featured Game: Cyber Sokoban (NEW 1982 Server Logistics Puzzle) */}
        {isArcadeCardVisible('cyber_sokoban') && (
        <div className={`bg-gradient-to-br from-slate-900 via-orange-950/40 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_sokoban') ? 'border-orange-400/80 hover:border-orange-300 shadow-orange-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 border border-amber-300/50 flex items-center justify-center text-white shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🤖</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_sokoban')}
                {renderScoreBadges('cyber_sokoban', cyberSokobanHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-orange-400/20 text-orange-300 text-[10px] font-mono font-black uppercase tracking-wider border border-orange-400/30">
                {lang === 'en' ? 'NEW 🔥 SOKOBAN 1982' : 'NOU 🔥 SOKOBAN 1982'}
              </span>
              <span className="text-[10px] font-mono text-amber-300 font-bold">
                {lang === 'en' ? '12 VAULTS · GATES & PORTALS' : '12 NIVELE · PORȚI & PORTALURI'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-orange-300 transition-colors">
              {lang === 'en' ? 'Cyber Sokoban: Server Architect 🤖📦' : 'Cyber Sokoban: Inginerul de Servere 🤖📦'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Master 12 cyber vaults: push encrypted crates, open laser gates with pressure plates, warp via quantum portals, and prevent kernel deadlocks!'
                : 'Rezolvă 12 seifuri logice: împinge lăzi criptate, deschide porți laser prin senzori P, folosește portaluri cuantice și evită deadlock-urile!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-orange-300 font-mono font-bold">🧩 1982 Logic Classic</span>
            {renderGameActionButton(
              'cyber_sokoban',
              'Cyber Sokoban: Inginerul de Servere',
              'Cyber Sokoban: Server Architect',
              'Joacă Sokoban 📦',
              'Play Sokoban 📦',
              'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 shadow-orange-500/25'
            )}
          </div>
        </div>
        )}

        {/* Featured Game: Cyber Frogger (NEW 1981 Network Hopper) */}
        {isArcadeCardVisible('cyber_frogger') && (
        <div className={`bg-gradient-to-br from-slate-900 via-emerald-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_frogger') ? 'border-emerald-400/80 hover:border-emerald-300 shadow-emerald-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 border border-emerald-300/50 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🐸</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_frogger')}
                {renderScoreBadges('cyber_frogger', cyberFroggerHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-400/20 text-emerald-300 text-[10px] font-mono font-black uppercase tracking-wider border border-emerald-400/30">
                {lang === 'en' ? 'NEW 🔥 FROGGER 1981' : 'NOU 🔥 FROGGER 1981'}
              </span>
              <span className="text-[10px] font-mono text-cyan-300 font-bold">
                {lang === 'en' ? '5 SERVER PORTS' : '5 PORTURI SERVER'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors">
              {lang === 'en' ? 'Cyber Frogger: Network Hopper 🐸⚡' : 'Cyber Frogger: Traversarea Rețelei 🐸⚡'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Dodge Trojan & Phishing traffic, hop across Data Logs and diving Sync Turtles, grab Cyber Shields, and connect all 5 Server Ports!'
                : 'Evită traficul cu Troieni și Phishing, sari pe Pachetele de Date și Țestoasele Sync și conectează toate cele 5 Porturi de Server!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-emerald-300 font-mono font-bold">🕹️ 1981 Retro Arcade</span>
            {renderGameActionButton(
              'cyber_frogger',
              'Cyber Frogger: Traversarea Rețelei',
              'Cyber Frogger: Network Hopper',
              'Joacă Frogger 🐸',
              'Play Frogger 🐸',
              'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 shadow-emerald-500/25'
            )}
          </div>
        </div>
        )}

        {/* Featured Game: Cyber Arkanoid (NEW 1986 Brick Breaker) */}
        {isArcadeCardVisible('cyber_arkanoid') && (
        <div className={`bg-gradient-to-br from-slate-900 via-sky-950/50 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_arkanoid') ? 'border-sky-400/80 hover:border-sky-300 shadow-sky-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 border border-sky-300/50 flex items-center justify-center text-white shadow-lg shadow-sky-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🧱</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_arkanoid')}
                {renderScoreBadges('cyber_arkanoid', cyberArkanoidHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-400/20 text-sky-300 text-[10px] font-mono font-black uppercase tracking-wider border border-sky-400/30">
                {lang === 'en' ? 'NEW 🔥 ARKANOID 1986' : 'NOU 🔥 ARKANOID 1986'}
              </span>
              <span className="text-[10px] font-mono text-emerald-300 font-bold">
                {lang === 'en' ? '8 POWER-UPS & BOSS' : '8 PUTERI & BOSS AI'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-sky-300 transition-colors">
              {lang === 'en' ? 'Cyber Arkanoid: Firewall Breaker 🧱⚡' : 'Cyber Arkanoid: Spărgătorul de Firewall 🧱⚡'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Shatter encrypted Firewall blocks across 6 cyber sectors, catch Laser, Multi-Ball, Plasma & Magnet capsules, and purge the Rogue AI Kernel!'
                : 'Sparge blocurile Firewall criptate în 6 sectoare, prinde capsule cu Laser, Multi-Sferă, Plasmă și Magnet, și distruge Nucleul AI Corupt!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-sky-300 font-mono font-bold">🕹️ 1986 Retro Arcade</span>
            {renderGameActionButton(
              'cyber_arkanoid',
              'Cyber Arkanoid: Spărgătorul de Firewall',
              'Cyber Arkanoid: Firewall Breaker',
              'Joacă Arkanoid 🧱',
              'Play Arkanoid 🧱',
              'bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-sky-500/25'
            )}
          </div>
        </div>
        )}

        {/* Featured Game 1: Cyber Pac-Man (NEW Authentic 1980s Retro Arcade) */}
        {isArcadeCardVisible('cyber_pacman') && (
        <div className={`bg-gradient-to-br from-slate-900 via-amber-950/40 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_pacman') ? 'border-yellow-400/80 hover:border-yellow-300 shadow-yellow-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 border border-yellow-300/50 flex items-center justify-center text-slate-950 shadow-lg shadow-yellow-500/30 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">🟡</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_pacman')}
                {renderScoreBadges('cyber_pacman', cyberPacmanHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-yellow-400/20 text-yellow-300 text-[10px] font-mono font-black uppercase tracking-wider border border-yellow-400/30">
                {lang === 'en' ? 'NEW 🔥 RETRO PAC-MAN' : 'NOU 🔥 RETRO PAC-MAN'}
              </span>
              <span className="text-[10px] font-mono text-purple-300 font-bold flex items-center gap-1">
                <Ghost className="w-3 h-3 text-pink-400" />
                {lang === 'en' ? '4 AI GHOSTS' : '4 FANTOME CU AI'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-yellow-300 transition-colors">
              {lang === 'en' ? 'Cyber Pac-Man: Bit Crusher 🟡👻' : 'Cyber Pac-Man: Curățătorul de Biți 🟡👻'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Devour data bits in the cyber maze, grab retro hardware loot (Floppy, NVMe, Qubit), trigger Firewall Overclock, and quarantine rogue virus ghosts!'
                : 'Curăță toți biții de date din labirint, colectează componente hardware retro (Floppy, NVMe, Qubit), activează Firewall Overclock și pune virușii în carantină!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-yellow-300 font-mono font-bold">🕹️ 1980s Retro Arcade</span>
            {renderGameActionButton(
              'cyber_pacman',
              'Cyber Pac-Man: Curățătorul de Biți',
              'Cyber Pac-Man: Bit Crusher',
              'Joacă Pac-Man 🟡',
              'Play Pac-Man 🟡',
              'bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 shadow-yellow-500/25'
            )}
          </div>
        </div>
        )}

        {/* Featured Game: Cyber Invaders (NEW Space Arcade 1980s) */}
        {isArcadeCardVisible('cyber_invaders') && (
        <div className={`bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_invaders') ? 'border-cyan-500/70 hover:border-cyan-400 shadow-cyan-500/10' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 border border-cyan-400/50 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform shrink-0">
                <Rocket className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_invaders')}
                {renderScoreBadges('cyber_invaders', cyberInvadersHighScore, 'pts')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-black uppercase tracking-wider">
                {lang === 'en' ? 'NEW 🔥 SPACE INVADERS' : 'NOU 🔥 SPACE INVADERS'}
              </span>
              <span className="text-[10px] font-mono text-amber-300 font-bold">
                {lang === 'en' ? '9 WAVES & BOSSES' : '9 VALURI & BOȘI'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-cyan-300 transition-colors">
              {lang === 'en' ? 'Cyber Invaders: Code Galaxy 🚀👾' : 'Cyber Invaders: Galaxia Codului 🚀👾'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Blast invading malware swarms, collect RAM capacitors, trigger EMP bombs, and answer trivia for 5.0 GHz Hyper Overclock!'
                : 'Spulberă roiurile de viruși, colectează cipuri RAM, lansează bombe EMP și răspunde la trivia pentru viteză Hyper Overclock 5.0 GHz!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-cyan-300 font-mono font-bold">👾 1980s Retro Arcade</span>
            {renderGameActionButton(
              'cyber_invaders',
              'Cyber Invaders: Galaxia Codului',
              'Cyber Invaders: Code Galaxy',
              'Lansează Misiunea 🚀',
              'Launch Mission 🚀',
              'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-cyan-500/25'
            )}
          </div>
        </div>
        )}

        {/* Game 1: Speed Typing */}
        {isArcadeCardVisible('typing') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'typing') ? 'border-slate-700/80 hover:border-cyan-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border-2 border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                <Keyboard className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('typing')}
                {renderScoreBadges('typing', typingHighScore, 'WPM')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Typing Sprint' : 'Viteză la Tastatură'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-cyan-300 transition-colors">
              {lang === 'en' ? 'Speed Typing TIC' : 'Vitezomanul Tastaturii'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Type curriculum computer science words under time pressure. Tracks words-per-minute (WPM) and combos.'
                : 'Tastează termeni reali din TIC (procesor, memorie, folder, rețea) contra cronometru. Măsoară WPM și acuratețea.'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">⏱️ 30s / 60s</span>
            {renderGameActionButton(
              'typing',
              'Vitezomanul Tastaturii',
              'Speed Typing TIC',
              'Joacă Acum',
              'Play Now',
              'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 2: Mouse Agility */}
        {isArcadeCardVisible('mouse') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'mouse') ? 'border-slate-700/80 hover:border-emerald-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
                <MousePointer className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('mouse')}
                {renderScoreBadges('mouse', mouseHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Precision & Reflexes' : 'Coordonare & Reflexe'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors">
              {lang === 'en' ? 'Mouse Master' : 'Maestrul Mouse-ului'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Sharpen mouse skills: single left-click, fast double-click, context right-click, and file drag & drop into folders.'
                : 'Exersează comenzile esențiale: Click Stânga, Dublu-Click Rapid, Click Dreapta pe dosare și Glisare Drag & Drop!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">⏱️ 45s</span>
            {renderGameActionButton(
              'mouse',
              'Maestrul Mouse-ului',
              'Mouse Master',
              'Joacă Acum',
              'Play Now',
              'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 2B: Mouse Agility V2 (PRO COMPLEX) */}
        {isArcadeCardVisible('mouse_v2') && (
        <div className={`bg-gradient-to-b from-slate-900 to-slate-950 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'mouse_v2') ? 'border-cyan-500/40 hover:border-cyan-400 shadow-cyan-950/30' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute top-0 right-0 px-3 py-0.5 bg-gradient-to-l from-amber-500 to-cyan-500 text-slate-950 font-black text-[9px] uppercase tracking-wider rounded-bl-xl font-mono shadow-md">
            {lang === 'en' ? '🔥 PRO VERSION 2.0' : '🔥 VERSIUNEA 2.0 PRO'}
          </div>

          <div>
            <div className="flex items-start justify-between gap-2 mb-3 mt-1">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border-2 border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-lg shadow-cyan-500/10 shrink-0">
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('mouse_v2')}
                {renderScoreBadges('mouse_v2', mouseV2HighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 text-[10px] font-bold uppercase tracking-wider mb-2 border border-cyan-500/20">
              {lang === 'en' ? 'Clicker & Reflex Lab V2' : 'Periferice & Clicker V2'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Mouse Master 2.0' : 'Maestrul Mouse-ului 2.0'}</span>
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Ultra-advanced V2: 10 Campaign Stages, Laser Wire Tracing, Scroll-Storm, Lasso Multi-Select, Overclock Boss Battles, and DPI Hardware Workshop!'
                : 'Versiunea 2 super-complexă: 10 Etape de Misiuni, Circuite Optice de trasat, Rotiță Scroll-Storm, Selecție Lasso, Boși CPS și Atelier Hardware DPI!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-cyan-300 font-mono font-bold">10 Etape • CPS Lab</span>
            {renderGameActionButton(
              'mouse_v2',
              'Maestrul Mouse-ului 2.0',
              'Mouse Master Pro 2.0',
              'Joacă v2.0 Pro',
              'Play v2.0 Pro',
              'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 3: 2048 Binary */}
        {isArcadeCardVisible('2048') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, '2048') ? 'border-slate-700/80 hover:border-amber-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border-2 border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform shrink-0">
                <Binary className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('2048')}
                {renderScoreBadges('game2048', game2048HighScore, 'pts')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Binary Logic' : 'Gândire & Logică Binară'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                ⭐ +3.000 pts
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-amber-300 transition-colors">
              {lang === 'en' ? '2048 Binary Bytes' : '2048 Binar TIC'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Slide & merge powers of 2. Enhanced points for higher difficulty + a HUGE 3,000 pts extra bonus for synthesizing 2048 B (2 KB)!'
                : 'Unește puterile lui 2: 2 B, 4 B... Punctaj mărit pentru dificultate ridicată și un BONUS EXTRA de +3.000 puncte pentru cine atinge 2048 B!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🧠 Puzzle</span>
            {renderGameActionButton(
              '2048',
              '2048 Binar TIC',
              '2048 Binary Bytes',
              'Joacă Acum',
              'Play Now',
              'bg-amber-600 hover:bg-amber-500 shadow-amber-600/30'
            )}
          </div>
        </div>
        )}

        {/* Placed mid-list per request: OJI / BAC Info 2027 Predictor C++ & Pseudocod */}
        {isArcadeCardVisible('bac_oji_predictor') && (
        <div className={`bg-gradient-to-br from-slate-900 via-emerald-950/35 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'bac_oji_predictor') ? 'border-emerald-400/70 hover:border-emerald-300 shadow-emerald-500/15' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-indigo-500 border border-emerald-300/40 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform shrink-0">
                <span className="text-2xl select-none">📐</span>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('bac_oji_predictor')}
                {renderScoreBadges('bac_oji_predictor', bacOjiPredictorHighScore, 'pts')}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-mono">
              <span className="font-black text-emerald-300">
                {lang === 'en' ? 'BAC & OJI 2027' : 'BAC & OJI 2027'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300 font-bold">
                {lang === 'en' ? '30 Verified Items' : '30 Itemi Verificați'}
              </span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors">
              {lang === 'en' ? 'OJI / BAC 2027: C++ & Pseudocode Predictor' : 'OJI / BAC 2027: Predictor C++ & Pseudocod'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Dual Pseudocode/C++20 exam simulator for OJI (Mar 13), Mock BAC (Mar 24) & BAC (Jun 17). Step-by-step variable trace tables, recursion, graphs, bitwise tricks & estimated 1.00–10.00 grade.'
                : 'Simulator dual Pseudocod / C++20 pentru OJI (13 mar), Simulare BAC (24 mar) și BAC (17 iun). Tabel de urmărire pas cu pas, grile, recursivitate, grafuri, biți și notă simulată 1,00–10,00!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-emerald-300 font-mono font-bold">Max 3.000 XP · Dual View</span>
              <a
                href={lang === 'en' ? '/arcade/bac-oji-2027-predictor/en/' : '/arcade/bac-oji-2027-predictor/'}
                className="text-[10px] font-mono text-sky-300 hover:text-sky-200 underline underline-offset-2"
              >
                {lang === 'en' ? '2027 Calendar & Solved Items →' : 'Calendar 2027 & Grile Rezolvate →'}
              </a>
            </div>
            {renderGameActionButton(
              'bac_oji_predictor',
              'OJI / BAC 2027: Predictor C++ & Pseudocod',
              'OJI / BAC 2027: C++ & Pseudocode Predictor',
              'Începe Testul 📐',
              'Start Exam 📐',
              'bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 hover:from-emerald-300 hover:to-indigo-300 text-slate-950 shadow-emerald-500/20'
            )}
          </div>
        </div>
        )}

        {/* Game 4: PC Builder (Constructorul de PC-uri - Misiunea Hardware) */}
        {isArcadeCardVisible('pcbuilder') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'pcbuilder') ? 'border-slate-700/80 hover:border-blue-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border-2 border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform shrink-0">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('pcbuilder')}
                {renderScoreBadges('pcbuilder', pcBuilderHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Hardware & Architecture' : 'Sisteme de Calcul & Hardware'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-blue-300 transition-colors">
              {lang === 'en' ? 'PC Builder: Hardware Mission' : 'Constructorul de PC-uri'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Mount CPU, RAM, GPU, SSD, and PSU into correct motherboard slots. Avoid short circuits and boot up your PC!'
                : 'Trage CPU-ul, plăcuțele RAM, placa video, SSD-ul și sursa în sloturile corecte. Evită scurtcircuitele și pornește PC-ul!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🖥️ 3 Niveluri & POST</span>
            {renderGameActionButton(
              'pcbuilder',
              'Constructorul de PC-uri',
              'PC Builder: Hardware Mission',
              'Asamblează',
              'Assemble',
              'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 5: Cyber Dino: Matrix Rush (Dinozaurul Chrome TIC) */}
        {isArcadeCardVisible('cyber_dino') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden bg-gradient-to-b from-emerald-950/30 to-slate-900 ${
          isGameOpen(gameSettings, 'cyber_dino') ? 'border-emerald-500/60 hover:border-emerald-400' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shrink-0">
                🦖
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_dino')}
                {renderScoreBadges('cyber_dino', cyberDinoHighScore, 'pts')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Arcade Runner' : 'Chrome Edition'}
              </div>
              <span className="text-[10px] text-teal-400 font-mono font-bold">⚡ Viteză Progresivă</span>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
              <span>Cyber Dino: Matrix Rush</span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Cyberpunk runner inspired by Google Dino! Jump capacitors, duck Wi-Fi drones, collect bits and blast glitch bosses with progressive speed!'
                : 'Adaptarea cyberpunk a jocului Google Dino! Sari peste condensatori, alunecă sub drone Wi-Fi, colectează biți și accelerează progresiv prin Matrix!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-emerald-400 font-mono">⚡ 3 Moduri & Lasere</span>
            {renderGameActionButton(
              'cyber_dino',
              'Cyber Dino: Matrix Rush',
              'Cyber Dino Runner',
              'Joacă',
              'Run',
              'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-600/30',
              'arcade-btn-start-cyber-dino'
            )}
          </div>
        </div>
        )}

        {/* Game 6: Cyber-Safe Detective */}
        {isArcadeCardVisible('detective') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'detective') ? 'border-slate-700/80 hover:border-rose-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border-2 border-rose-500/30 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('detective')}
                {renderScoreBadges('detective', cyberHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-rose-500/10 text-rose-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Cyber Security' : 'Securitate Digitală'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-rose-300 transition-colors">
              {lang === 'en' ? 'Cyber-Safe Detective' : 'Detectivul Cyber-Safe'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Investigate emails, SMS, and popups with the forensic Magnifier. Expose phishing traps and scam prizes!'
                : 'Analizează e-mailuri, SMS-uri și pop-up-uri cu Lupa de Detectiv criminalistică. Depistează capcanele online!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🔍 8 Cazuri & Lupă</span>
            {renderGameActionButton(
              'detective',
              'Detectivul Cyber-Safe',
              'Cyber-Safe Detective',
              'Anchetă',
              'Investigate',
              'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 7: File Organizer Express */}
        {isArcadeCardVisible('files') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'files') ? 'border-slate-700/80 hover:border-blue-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border-2 border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform shrink-0">
                <Folder className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('files')}
                {renderScoreBadges('files', filesHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'File System' : 'Dosare & Extensii'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-blue-300 transition-colors">
              {lang === 'en' ? 'File Organizer Express' : 'Sortatorul de Fișiere'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Sort incoming files (.docx, .jpg, .mp3, .zip, .exe) into their correct laboratory folders before the 45s timer ends!'
                : 'Clasifică fișierele (.docx, .jpg, .mp3, .zip, .exe) în dosarele corecte ale laboratorului contra cronometru în 45s!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">⏱️ 45s Sprint</span>
            {renderGameActionButton(
              'files',
              'Sortatorul de Fișiere',
              'File Tree Master',
              'Sortează',
              'Organize',
              'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 8: Redstone Logic Lab (Minecraft TIC Edition) - Position 8 */}
        {isArcadeCardVisible('redstone_lab') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden bg-gradient-to-b from-rose-950/25 to-slate-900 ${
          isGameOpen(gameSettings, 'redstone_lab') ? 'border-rose-500/60 hover:border-rose-400' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center justify-center text-rose-400 text-2xl group-hover:scale-110 transition-transform shadow-md shadow-rose-600/20 shrink-0">
                ⛏️
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('redstone_lab')}
                {renderScoreBadges('redstone_lab', redstoneLabHighScore, 'XP')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-rose-500/15 text-rose-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Minecraft TIC' : 'Minecraft TIC'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-300 text-[10px] font-mono border border-rose-500/30">
                ⚡ 12 Misiuni & Circuite
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-rose-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Redstone Logic Lab' : 'Circuite Redstone'}</span>
              <Zap className="w-4 h-4 text-rose-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Master advanced binary electronics in Minecraft: repeaters, NOT torches, logic gates (AND, OR, XOR, NAND), RS-NOR latch RAM & Half-Adders!'
                : 'Stăpânește electronica binară avansată în Minecraft: repetitoare cu temporizare, torțe NOT, porți logice, celule RAM RS-NOR și sumatoare ALU!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-rose-400 font-mono">💎 Diamante & XP</span>
            {renderGameActionButton(
              'redstone_lab',
              'Circuite Redstone',
              'Redstone Logic Lab',
              'Intră în Lab',
              'Enter Lab',
              'bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 shadow-rose-600/30',
              'arcade-btn-start-redstone-lab'
            )}
          </div>
        </div>
        )}

        {/* Game 9: Binary Bit Factory */}
        {isArcadeCardVisible('binary_factory') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'binary_factory') ? 'border-slate-700/80 hover:border-amber-400/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border-2 border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('binary_factory')}
                {renderScoreBadges('binary_factory', binaryFactoryHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Binary Electronics' : 'Arhitectură & Biți'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-amber-300 transition-colors">
              {lang === 'en' ? 'Binary Bit Factory' : 'Decodorul Binar (0 și 1)'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Turn powers-of-2 switches ON (1) or OFF (0) to encode target decimal numbers into binary bits (4 bits or 1 byte).'
                : 'Comută becurile interactive ale puterilor lui 2 (128, 64, 32... 1) pentru a forma numărul zecimal țintă în binar!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">💡 4 sau 8 Biți</span>
            {renderGameActionButton(
              'binary_factory',
              'Decodorul Binar (0 și 1)',
              'Binary Bit Factory',
              'Decodifică',
              'Decode',
              'bg-amber-600 hover:bg-amber-500 shadow-amber-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 10: Algorithm Maze Robot */}
        {isArcadeCardVisible('maze') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'maze') ? 'border-slate-700/80 hover:border-emerald-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
                <Bot className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('maze')}
                {renderScoreBadges('maze', mazeHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Algorithms & Logic' : 'Gândire Algoritmică'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors">
              {lang === 'en' ? 'Algorithm Maze Robot' : 'Labirintul Algoritmic'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Program sequences of forward movements, 90° rotations, and repeat loops to navigate obstacles and reach servers!'
                : 'Programează secvențe de pași, viraje la 90° și bucle de repetare pentru a ghida robotul printre circuite!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🤖 5 Niveluri TIC</span>
            {renderGameActionButton(
              'maze',
              'Labirintul Algoritmic',
              'Algorithm Maze Robot',
              'Programează',
              'Program',
              'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 11: Firewall Defender */}
        {isArcadeCardVisible('firewall') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'firewall') ? 'border-slate-700/80 hover:border-red-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-red-500/15 border-2 border-red-500/30 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('firewall')}
                {renderScoreBadges('firewall', firewallHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-red-500/10 text-red-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Network Defense' : 'Securitate & Antivirus'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-red-300 transition-colors">
              {lang === 'en' ? 'Firewall Defender' : 'Scutul Antivirus & Firewall'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Inspect inbound network packets by protocol and port. Allow legitimate homework traffic and BLOCK dangerous malware!'
                : 'Inspectează pachetele de rețea după protocol și port. Permite traficul școlar legitim și blochează troienii și virușii!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🛡️ 45s Defensă</span>
            {renderGameActionButton(
              'firewall',
              'Scutul Antivirus & Firewall',
              'Firewall Defender',
              'Apără',
              'Defend',
              'bg-red-600 hover:bg-red-500 shadow-red-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 12: RGB Pixel Master (Grafică Digitală 2D & Pixeli) */}
        {isArcadeCardVisible('rgb_pixel') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'rgb_pixel') ? 'border-slate-700/80 hover:border-purple-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border-2 border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform shrink-0">
                <Palette className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('rgb_pixel')}
                {renderScoreBadges('rgb_pixel', rgbHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? '2D Graphics & Colors' : 'Grafică Digitală & Pixeli'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-purple-300 transition-colors">
              {lang === 'en' ? 'RGB Pixel Master' : 'Maestrul Pixelilor RGB'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Synthesize RGB sub-pixels (Red, Green, Blue 0-255), recreate retro pixel art sprites, and decode resolution & formats!'
                : 'Experimentează sinteza luminii RGB (0-255), reconstruiește mozaicuri pixel art și rezolvă misiunile de rezoluție și formate!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🎨 3 Moduri TIC</span>
            {renderGameActionButton(
              'rgb_pixel',
              'Maestrul Pixelilor RGB',
              'RGB Pixel Master',
              'Pictează',
              'Paint',
              'bg-purple-600 hover:bg-purple-500 shadow-purple-600/30'
            )}
          </div>
        </div>
        )}

        {/* Game 13: Byte Slider 3x3 (Puzzle-ul Unităților de Date & Jocul 15) */}
        {isArcadeCardVisible('byte_slider') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'byte_slider') ? 'border-slate-700/80 hover:border-emerald-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('byte_slider')}
                {renderScoreBadges('byte_slider', byteSliderHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Sliding Puzzle 3×3' : 'Puzzle 3×3 & Unități de Date'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors">
              {lang === 'en' ? 'Byte Slider 3×3' : 'Byte Slider 3×3 (Jocul 15)'}
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Classic 15-puzzle adapted for CS! Slide adjacent tiles to order data units: Bit, Byte, KB, MB, GB, TB, PB, and EB with soft shuffle.'
                : 'Jocul clasic 15 adaptat pentru TIC! Glisează piesele adiacente pentru a ordona unitățile de la Bit la Exabyte, cu amestecare inteligentă garantat rezolvabilă.'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🧩 8 Unități + Liber</span>
            {renderGameActionButton(
              'byte_slider',
              'Byte Slider 3×3 (Jocul 15)',
              'Byte Slider 3×3',
              'Rezolvă',
              'Slide',
              'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30',
              'arcade-btn-start-byte-slider'
            )}
          </div>
        </div>
        )}

        {/* Game 14: File-Drop (Tetris cu Fișiere & Extensii) */}
        {isArcadeCardVisible('file_drop') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'file_drop') ? 'border-slate-700/80 hover:border-sky-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border-2 border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform shrink-0">
                <FileDown className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('file_drop')}
                {renderScoreBadges('file_drop', fileDropHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-sky-500/10 text-sky-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Tetris File Sorter' : 'Tetris cu Fișiere & Extensii'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-sky-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'File-Drop (Tetris)' : 'File-Drop (Tetris Fișiere)'}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Hyper-addictive Tetris mechanics! Guide falling files (.docx, .png, .mp3, viruses) into the right folders. Stack, trigger line clears, and neutralize malware!'
                : 'Mecanică captivantă stil Tetris! Potrivește fișierele (.docx, .png, .mp3, .zip, viruși .exe) în folderele corecte înainte să cadă la bază. Curăță folderele și fă combo-uri!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">⚡ 5 Foldere + Stack</span>
            {renderGameActionButton(
              'file_drop',
              'File-Drop (Tetris Fișiere)',
              'File-Drop (Tetris)',
              'Joacă',
              'Drop',
              'bg-sky-600 hover:bg-sky-500 shadow-sky-600/30',
              'arcade-btn-start-file-drop'
            )}
          </div>
        </div>
        )}

        {/* Game 15: Cyber-Safe Minesweeper (Căutătorul de Viruși) */}
        {isArcadeCardVisible('virus_sweeper') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'virus_sweeper') ? 'border-slate-700/80 hover:border-rose-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border-2 border-rose-500/30 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform shrink-0">
                <Biohazard className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('virus_sweeper')}
                {renderScoreBadges('virus_sweeper', virusSweeperHighScore, 'pts')}
              </div>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-md bg-rose-500/10 text-rose-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              {lang === 'en' ? 'Cyber Minesweeper' : 'Căutătorul de Viruși'}
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-rose-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Virus Sweeper (Cyber-Safe)' : 'Căutătorul de Viruși (Minesweeper)'}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Classic Minesweeper reimagined for cybersecurity! Scan safe network nodes, calculate adjacent infection clues, place Antivirus Shields on Trojans, and deploy Sonar pings!'
                : 'Mecanica clasică Minesweeper adaptată pentru securitate online! Scanează nodurile de rețea sigure, calculează virușii adiacenți din cifre și plasează Scuturi Antivirus pe stațiile infectate!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-mono">🛡️ Scut + Sonar + Buffer</span>
            {renderGameActionButton(
              'virus_sweeper',
              'Căutătorul de Viruși (Minesweeper)',
              'Virus Sweeper (Cyber-Safe)',
              'Joacă',
              'Sweep',
              'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30',
              'arcade-btn-start-virus-sweeper'
            )}
          </div>
        </div>
        )}

        {/* Game 16: Roblox Blox Clicker Champion (Hardware Clicker, Pet Gacha & Boss Raids) */}
        {isArcadeCardVisible('roblox_clicker') && (
        <div className={`bg-gradient-to-b from-slate-900 via-rose-950/30 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'roblox_clicker') ? 'border-rose-500/60 hover:border-rose-400' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-md shadow-rose-500/20 shrink-0">
                🟥
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('roblox_clicker')}
                {renderScoreBadges('roblox_clicker', robloxClickerHighScore, 'Blox')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-rose-500/15 text-rose-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Roblox Clicker' : 'Roblox Clicker TIC'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 text-[10px] font-mono border border-amber-500/30">
                🐾 Pets + Raid Boss
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-rose-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Roblox Blox Clicker Champion' : 'Roblox Blox Clicker: Pet & Boss'}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Hyper-engaging Roblox clicker simulator! Click the Blox, hatch legendary cyber pets with luck multipliers, upgrade hardware rigs, defeat Mega Malware Bosses, and sabotage rivals!'
                : 'Clicker simulator în stil Roblox! Apasă pe Mega Blox, clocește pet-uri cibernetice legendare, cumpără upgrade-uri de hardware, învinge Boșii Malware și folosește sabotaje!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-rose-400 font-mono">⚡ Clicker + Gacha + PvP</span>
            {renderGameActionButton(
              'roblox_clicker',
              'Roblox Blox Clicker: Pet & Boss',
              'Roblox Blox Clicker Champion',
              'Joacă Clicker',
              'Play Clicker',
              'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 shadow-rose-600/30',
              'arcade-btn-start-roblox-clicker'
            )}
          </div>
        </div>
        )}

        {/* Game 17: Minecraft Voxel Logic Architect (Arhitectul de Calculatoare Voxel) */}
        {isArcadeCardVisible('voxel_architect') && (
        <div className={`bg-gradient-to-b from-stone-900 via-emerald-950/20 to-stone-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'voxel_architect') ? 'border-emerald-500/60 hover:border-emerald-400' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-md shadow-emerald-500/20 shrink-0">
                🧱
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('voxel_architect')}
                {renderScoreBadges('voxel_architect', voxelArchitectHighScore, 'XP')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Minecraft Voxel' : 'Lumea Voxel TIC'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                💎 Sandbox + 8 Capitole
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Voxel Logic Architect (Minecraft CS)' : 'Voxel Architect: Calculatoare Minecraft'}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'The ultimate complex Minecraft Computer Science game! Mine ores, build logic buses, wire flip-flop RAM latches, construct 4-bit ALU adders, and run command blocks in sandbox or story mode!'
                : 'Cel mai complex joc Minecraft de Arhitectură Hardware! Extrage resurse, construiește porți logice, asamblează memorii RAM (RS-Latch), sumatoare ALU pe 4 biți și programează blocuri de comandă!'}
            </p>
          </div>

          <div className="pt-2 border-t border-stone-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-emerald-400 font-mono">⚡ 15 PWR + Porți Logice</span>
            {renderGameActionButton(
              'voxel_architect',
              'Voxel Architect: Calculatoare Minecraft',
              'Voxel Logic Architect (Minecraft CS)',
              'Construiește',
              'Build World',
              'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 shadow-emerald-600/30',
              'arcade-btn-start-voxel-architect'
            )}
          </div>
        </div>
        )}

        {/* Game 18: PageCraft: Table & Layout Architect (Module 4B) */}
        {isArcadeCardVisible('page_craft') && (
        <div className={`bg-slate-900/90 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 ${
          isGameOpen(gameSettings, 'page_craft') ? 'border-slate-700/80 hover:border-indigo-500/60' : 'border-rose-500/40 opacity-95'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border-2 border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform shrink-0">
                <LayoutTemplate className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('page_craft')}
                {renderScoreBadges('page_craft', pageCraftHighScore, 'XP')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Module 4B • Word Layout' : 'Modulul 4B • Machetare Word'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 text-[10px] font-mono border border-purple-500/30">
                ✨ 4 Moduri Interactive
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'PageCraft: Table & Layout Master' : 'PageCraft: Arhitectul de Tabele & Layout'}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Design dynamic school newspapers! Master live text wrapping (Square, Behind), 1:1 picture aspect ratio, cell merging, layer hierarchy, and A4 page pagination in fast-paced arcade challenges!'
                : 'Machetează reviste școlare interactive! Stăpânește încadrarea textului (Square, Behind), raportul de aspect 1:1 la imagini, îmbinarea celulelor de orar, ordinea straturilor și paginarea dinamică A4!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-indigo-400 font-mono">⚡ Blitz 60s + Studio Live</span>
            {renderGameActionButton(
              'page_craft',
              'PageCraft: Arhitect de Tabele & Layout',
              'PageCraft: Table & Layout Master',
              'Machetează Acum',
              'Start Layout',
              'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-indigo-600/30',
              'arcade-btn-start-page-craft'
            )}
          </div>
        </div>
        )}

        {/* Game 19: Hacker vs. Defender (Atac & Peticire 1v1) */}
        {isArcadeCardVisible('hacker_defense') && (
        <div className={`bg-gradient-to-b from-slate-900 via-rose-950/25 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'hacker_defense') ? 'border-rose-500/60 hover:border-emerald-400' : 'border-rose-500/40 opacity-95'
        }`}>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-md shadow-rose-500/20 shrink-0">
                🛡️
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('hacker_defense')}
                {renderScoreBadges('hacker_defense', hackerDefenseHighScore, 'XP')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-rose-500/15 text-rose-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Cybersecurity 1v1' : 'Securitate Cibernetică 1v1'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                ⚔️ Inversare Roluri 45s
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Hacker vs. Defender (Attack & Patch)' : 'Hacker vs. Defender (Atac & Peticire 1v1)'}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Tactical 1v1 cyber battle: The Attacker launches disguised Trojans, phishing emails, and brute-force sprays; the Defender patches live using Firewall, Antivirus, and 2FA. At 45 seconds, roles reverse automatically!'
                : 'Bătălie tactică 1 la 1: Atacatorul lansează valuri de Troieni mascați, e-mailuri de phishing și forțare brută; Apărătorul peticește în timp real cu Firewall, Antivirus și 2FA. După 45 secunde, rolurile se inversează automat!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-emerald-400 font-mono">🛡️ 2 Runde x 45s + Salvare DB sigură</span>
            {renderGameActionButton(
              'hacker_defense',
              'Hacker vs. Defender (Atac & Peticire 1v1)',
              'Hacker vs Defender (Attack & Patch 1v1)',
              'Luptă Cibernetică',
              'Start Cyber Duel',
              'bg-gradient-to-r from-rose-600 via-purple-600 to-emerald-600 hover:from-rose-500 hover:to-emerald-500 shadow-rose-600/30',
              'arcade-btn-start-hacker-defense'
            )}
          </div>
        </div>
        )}

        {/* Game 20: Cyber Snake / Șarpele Algoritmic 🐍 (Gândire Algoritmică & Scratch) */}
        {isArcadeCardVisible('cyber_snake') && (
        <div className={`bg-gradient-to-b from-slate-900 via-emerald-950/25 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'cyber_snake') ? 'border-emerald-500/60 hover:border-cyan-400' : 'border-emerald-500/40 opacity-95'
        }`}>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-md shadow-emerald-500/20 shrink-0">
                🐍
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('cyber_snake')}
                {renderScoreBadges('cyber_snake', cyberSnakeHighScore, 'XP')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Algorithmic Thinking & Scratch' : 'Gândire Algoritmică & Scratch'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 text-[10px] font-mono border border-cyan-500/30">
                🧩 Blocuri Scratch + Scut
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Cyber Snake: Algorithmic Serpent' : 'Cyber Snake: Șarpele Algoritmic'}</span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Classic Snake reimagined: collect Scratch code blocks (Move 10 steps, If wall Turn, Repeat 4x) into an active execution queue. Compiling scripts unleashes an invulnerability shield to eat and purge patrolling red malware bugs!'
                : 'Jocul clasic Snake reimaginat: colectează blocuri reale de cod Scratch (Mergi 10 pași, Dacă perete Ocolește, Repetă de 4 ori) în coada de execuție. Compilarea algoritmilor declanșează scuturi de protecție pentru a nimici virușii roșii ce patrulează pe matrice!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-emerald-400 font-mono">⚡ 3 Moduri + Coadă Script</span>
            {renderGameActionButton(
              'cyber_snake',
              'Cyber Snake: Șarpele Algoritmic 🐍',
              'Cyber Snake: Algorithmic Serpent 🐍',
              'Start Algoritm',
              'Launch Cyber Snake',
              'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 shadow-emerald-600/30',
              'arcade-btn-start-cyber-snake'
            )}
          </div>
        </div>
        )}

        {/* Game 21: Circuit Master Retro 80s: Arduino & Smart City ⚡ */}
        {isArcadeCardVisible('circuit_master') && (
        <div className={`bg-gradient-to-b from-slate-900 via-amber-950/20 to-slate-900 border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-between gap-4 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
          isGameOpen(gameSettings, 'circuit_master') ? 'border-amber-500/60 hover:border-amber-400' : 'border-amber-500/40 opacity-95'
        }`}>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border-2 border-amber-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-md shadow-amber-500/20 shrink-0">
                ⚡
              </div>
              <div className="flex flex-col items-end gap-1 min-w-0">
                {renderCardLockBadge('circuit_master')}
                {renderScoreBadges('circuit_master', circuitMasterHighScore, 'pts')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/15 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? 'Hardware & Smart City' : 'Robotică & Smart City'}
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 text-[10px] font-mono border border-cyan-500/30">
                🔌 Arduino Uno ATmega328P
              </div>
            </div>

            <h3 className="text-lg font-black text-white font-heading group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
              <span>{lang === 'en' ? 'Circuit Master 80s: Arduino & Smart City' : 'Circuit Master 80s: Arduino & Smart City'}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>

            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
              {lang === 'en'
                ? 'Retro 80s hardware engineering simulator: wire real Arduino breadboards (LDR, PIR, Ultrasonic HC-SR04, MQ-2 Gas), calibrate PWM and Ohm resistors on a CRT oscilloscope, dispatch millis() non-blocking events, and stabilize the Smart City power grid!'
                : 'Simulator hardware retro 80s: conectează senzori pe breadboard (LDR, PIR, Ultrasonic HC-SR04, Gaz MQ-2), calibrează PWM-ul și rezistențele Ohm pe osciloscop CRT, gestionează evenimentele multitasking fără delay() și salvează grila Smart City!'}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-amber-400 font-mono">⚡ 4 Etape Hardware + Boss Grid</span>
            {renderGameActionButton(
              'circuit_master',
              'Circuit Master 80s: Arduino & Smart City ⚡',
              'Circuit Master 80s: Arduino & Smart City ⚡',
              'Start Hardware Lab',
              'Launch Circuit Master',
              'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/30',
              'arcade-btn-start-circuit-master'
            )}
          </div>
        </div>
        )}
      </div>

      {/* Empty Search / Category State */}
      {visibleGamesCount === 0 && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 text-center">
          <div className="text-4xl mb-3">🎮</div>
          <h3 className="text-lg font-black text-white font-heading">
            {lang === 'en' ? 'No mini-games match your filter' : 'Niciun mini-joc nu se potrivește filtrului'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 mb-4">
            {lang === 'en' ? 'Reset filters to see all 28 educational mini-games.' : 'Resetează filtrele pentru a vedea toate cele 28 de mini-jocuri educative.'}
          </p>
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setArcadeCategory('all');
              setArcadeSearch('');
            }}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
          >
            {lang === 'en' ? 'Show All Mini-Games' : 'Arată Toate Jocurile'}
          </button>
        </div>
      )}

      {/* Featured 1v1 Realtime Duel Arena Card (Placed after games grid) */}
      {onOpenDuel && (
        <div className={`relative overflow-hidden border-2 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 sm:p-6 shadow-2xl transition-all ${
          isGameOpen(gameSettings, 'duel')
            ? 'bg-gradient-to-r from-rose-950/70 via-slate-900 to-amber-950/60 border-rose-500/50'
            : 'bg-slate-950/90 border-rose-500/40 opacity-90'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 mt-1 sm:mt-0 ring-2 ${
                isGameOpen(gameSettings, 'duel')
                  ? 'bg-gradient-to-tr from-rose-500 to-amber-500 ring-amber-400/40'
                  : 'bg-rose-950 border border-rose-500/50 text-rose-400 ring-rose-500/20'
              }`}>
                {isGameOpen(gameSettings, 'duel') ? (
                  <Swords className="w-6 h-6" />
                ) : (
                  <Lock className="w-6 h-6 text-rose-400" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold border border-rose-500/40">
                    MULTIPLAYER 1V1
                  </span>
                  {isGameOpen(gameSettings, 'duel') ? (
                    <span className="text-xs text-amber-300 font-mono font-bold flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      {lang === 'en' ? 'Live Room System' : 'Camere în Timp Real'}
                    </span>
                  ) : (
                    <span className="text-xs text-rose-400 font-mono font-bold flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      {lang === 'en' ? 'Locked by Teacher' : 'Închis de Profesor'}
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-black text-white font-heading mt-0.5">
                  {lang === 'en' ? 'Duel Arena: Challenge a Classmate!' : 'Arena Duel: Provoacă un Coleg de Bancă!'}
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-xl">
                  {lang === 'en'
                    ? 'Pick Cyber Sprint (Typing Race) or Quiz Blitz (TIC trivia) and compete head-to-head with live score sync.'
                    : 'Alege Cyber Sprint (cursă de tastare) sau Quiz Blitz (cultură TIC) și concurează 1 la 1 cu sincronizare instantanee.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleTryLaunchGame('duel', 'Arena Duel 1v1', 'Duel Arena 1v1')}
              className={`w-full sm:w-auto min-h-[42px] px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-lg cursor-pointer shrink-0 active:scale-95 whitespace-nowrap ${
                isGameOpen(gameSettings, 'duel')
                  ? 'bg-gradient-to-r from-rose-600 via-amber-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-white shadow-rose-600/30'
                  : 'bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-500/40 shadow-rose-950/40'
              }`}
            >
              {isGameOpen(gameSettings, 'duel') ? (
                <>
                  <Swords className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Launch Duel 1v1' : 'Lansează Duel 1v1'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-rose-400" />
                  <span>{lang === 'en' ? 'Locked' : 'Joc Închis'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Teacher Locked Game Modal */}
      <GameLockedModal
        isOpen={!!lockedModalInfo}
        onClose={() => setLockedModalInfo(null)}
        gameId={lockedModalInfo?.id || ''}
        gameTitle={lockedModalInfo?.title || ''}
        studentName={studentName}
        customMessage={gameSettings.customMessage}
      />
    </div>
  );
};
