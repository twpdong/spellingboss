import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ChampionshipHub, ChampionshipMode } from './components/championship/ChampionshipHub';
import { Phase1Dictation } from './components/championship/Phase1Dictation';
import { Phase2SuddenDeath } from './components/championship/Phase2SuddenDeath';
import { Phase3SpeedSpell } from './components/championship/Phase3SpeedSpell';
import { LearnHub, markLessonComplete } from './components/learn/LearnHub';
import { LessonViewer } from './components/learn/LessonViewer';
import { AccentPicker } from './components/shared/AccentPicker';
import { AccentProvider, useAccent } from './context/AccentContext';
import { lessons, Lesson } from './data/lessons';

type Screen = 'home' | 'championship' | ChampionshipMode | 'learn' | 'lesson';

function AppInner() {
  const [screen, setScreen] = useState<Screen>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [learnRefresh, setLearnRefresh] = useState(0);
  const [showPickerOverride, setShowPickerOverride] = useState(false);
  const { configured } = useAccent();

  const openLesson = (l: Lesson) => {
    setActiveLesson(l);
    setScreen('lesson');
  };

  const closeLesson = () => {
    if (activeLesson) {
      markLessonComplete(activeLesson.id);
      setLearnRefresh((n) => n + 1);
    }
    setScreen('learn');
  };

  const goLesson = (delta: number) => {
    if (!activeLesson) return;
    markLessonComplete(activeLesson.id);
    const idx = lessons.findIndex((l) => l.id === activeLesson.id);
    const next = lessons[idx + delta];
    if (next) setActiveLesson(next);
  };

  // First-visit or explicit reopen → show accent picker
  const needsPicker = !configured || showPickerOverride;

  return (
    <>
      {screen === 'p1' && <Phase1Dictation onExit={() => setScreen('championship')} />}
      {screen === 'p2' && <Phase2SuddenDeath onExit={() => setScreen('championship')} />}
      {screen === 'p3' && <Phase3SpeedSpell onExit={() => setScreen('championship')} />}
      {screen === 'championship' && (
        <ChampionshipHub onSelect={(m) => setScreen(m)} onBack={() => setScreen('home')} />
      )}
      {screen === 'lesson' && activeLesson && (
        <LessonViewer
          lesson={activeLesson}
          totalLessons={lessons.length}
          onBack={closeLesson}
          onPrev={
            lessons.findIndex((l) => l.id === activeLesson.id) > 0
              ? () => goLesson(-1)
              : undefined
          }
          onNext={
            lessons.findIndex((l) => l.id === activeLesson.id) < lessons.length - 1
              ? () => goLesson(1)
              : undefined
          }
        />
      )}
      {screen === 'learn' && (
        <LearnHub
          onSelect={openLesson}
          onBack={() => setScreen('home')}
          refreshKey={learnRefresh}
        />
      )}
      {screen === 'home' && (
        <Dashboard
          onStartChampionship={() => setScreen('championship')}
          onStartLearn={() => setScreen('learn')}
          onChangeAccent={() => setShowPickerOverride(true)}
        />
      )}

      {needsPicker && <AccentPicker onDone={() => setShowPickerOverride(false)} />}
    </>
  );
}

export default function App() {
  return (
    <AccentProvider>
      <AppInner />
    </AccentProvider>
  );
}
