import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ChampionshipHub, ChampionshipMode } from './components/championship/ChampionshipHub';
import { Phase1Dictation } from './components/championship/Phase1Dictation';
import { Phase2SuddenDeath } from './components/championship/Phase2SuddenDeath';
import { Phase3SpeedSpell } from './components/championship/Phase3SpeedSpell';

type Screen = 'home' | 'championship' | ChampionshipMode;

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');

  if (screen === 'p1') return <Phase1Dictation onExit={() => setScreen('championship')} />;
  if (screen === 'p2') return <Phase2SuddenDeath onExit={() => setScreen('championship')} />;
  if (screen === 'p3') return <Phase3SpeedSpell onExit={() => setScreen('championship')} />;

  if (screen === 'championship')
    return (
      <ChampionshipHub
        onSelect={(m) => setScreen(m)}
        onBack={() => setScreen('home')}
      />
    );

  return <Dashboard onStartChampionship={() => setScreen('championship')} />;
}
