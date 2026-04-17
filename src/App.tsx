import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ChampionshipHub, ChampionshipMode } from './components/championship/ChampionshipHub';
import { Phase1Dictation } from './components/championship/Phase1Dictation';
import { Phase2SuddenDeath } from './components/championship/Phase2SuddenDeath';
import { Phase3SpeedSpell } from './components/championship/Phase3SpeedSpell';
import { LearnHub, markLessonComplete } from './components/learn/LearnHub';
import { LessonViewer } from './components/learn/LessonViewer';
import { lessons, Lesson } from './data/lessons';

type Screen = 'home' | 'championship' | ChampionshipMode | 'learn' | 'lesson';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [learnRefresh, setLearnRefresh] = useState(0);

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

  // Championship routes
  if (screen === 'p1') return <Phase1Dictation onExit={() => setScreen('championship')} />;
  if (screen === 'p2') return <Phase2SuddenDeath onExit={() => setScreen('championship')} />;
  if (screen === 'p3') return <Phase3SpeedSpell onExit={() => setScreen('championship')} />;

  if (screen === 'championship')
    return <ChampionshipHub onSelect={(m) => setScreen(m)} onBack={() => setScreen('home')} />;

  // Learn routes
  if (screen === 'lesson' && activeLesson) {
    const idx = lessons.findIndex((l) => l.id === activeLesson.id);
    return (
      <LessonViewer
        lesson={activeLesson}
        totalLessons={lessons.length}
        onBack={closeLesson}
        onPrev={idx > 0 ? () => goLesson(-1) : undefined}
        onNext={idx < lessons.length - 1 ? () => goLesson(1) : undefined}
      />
    );
  }

  if (screen === 'learn')
    return <LearnHub onSelect={openLesson} onBack={() => setScreen('home')} refreshKey={learnRefresh} />;

  return (
    <Dashboard
      onStartChampionship={() => setScreen('championship')}
      onStartLearn={() => setScreen('learn')}
    />
  );
}
