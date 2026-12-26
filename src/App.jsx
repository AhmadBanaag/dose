import { useEffect, useState } from 'react';
import AddTaskModal from './components/AddTaskModal.jsx';
import BottomDockNav from './components/BottomDockNav.jsx';
import CreateProjectModal from './components/CreateProjectModal.jsx';
import FiveMinuteModal from './components/FiveMinuteModal.jsx';
import {
  BarChartIcon,
  FolderIcon,
  SparkleIcon,
} from './components/Icons.jsx';
import {
  DEFAULT_SETTINGS,
  INITIAL_CHALLENGES,
  INITIAL_PROJECTS,
} from './data/mockData.js';
import DailyChallenges from './pages/DailyChallenges.jsx';
import Home from './pages/Home.jsx';
import MyProjects from './pages/MyProjects.jsx';
import Progress from './pages/Progress.jsx';
import Settings from './pages/Settings.jsx';

const DOCK_CONFIG = {
  challenges: {
    left: { id: 'progress', label: 'Progress', icon: BarChartIcon },
    right: { id: 'projects', label: 'Projects', icon: FolderIcon },
  },
  progress: {
    left: { id: 'challenges', label: 'Daily Challenges', icon: SparkleIcon },
    right: { id: 'projects', label: 'Projects', icon: FolderIcon },
  },
  projects: {
    left: { id: 'progress', label: 'Progress', icon: BarChartIcon },
    right: { id: 'challenges', label: 'Daily Challenges', icon: SparkleIcon },
  },
  settings: {
    left: { id: 'progress', label: 'Progress', icon: BarChartIcon },
    right: { id: 'projects', label: 'Projects', icon: FolderIcon },
  },
};

function App() {
  const [activePage, setActivePage] = useState('home');
  const [challenges, setChallenges] = useState(INITIAL_CHALLENGES);
  const [todayChallengeId, setTodayChallengeId] = useState(INITIAL_CHALLENGES[0].id);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  // Modal states
  const [fiveMinuteItem, setFiveMinuteItem] = useState(null);
  const [projectModalState, setProjectModalState] = useState({
    isOpen: false,
    project: null,
  });
  const [addTaskModalState, setAddTaskModalState] = useState({
    isOpen: false,
    projectId: null,
  });

  // Apply light/dark theme class to the root HTML element.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings.theme]);

  const todayChallenge =
    challenges.find((item) => item.id === todayChallengeId) || challenges[0];

  // Derived progress stats computed from current in-memory state.
  const completedChallenges = challenges.filter((c) => c.completed);
  const completedTasks = projects.flatMap((p) =>
    p.tasks.filter((t) => t.completed)
  );
  const totalMinutesSpent =
    completedChallenges.reduce((sum, c) => sum + c.durationMinutes, 0) +
    completedTasks.reduce((sum, t) => sum + t.estimatedMinutes, 0);

  const handleToggleChallenge = (challengeId) => {
    setChallenges((prev) =>
      prev.map((item) =>
        item.id === challengeId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Cycle Today's Challenge forward through the mock challenge list.
  const handleRerollTodayChallenge = (currentId) => {
    if (challenges.length <= 1) return;
    const currentIndex = challenges.findIndex((item) => item.id === currentId);
    for (let offset = 1; offset < challenges.length; offset += 1) {
      const candidate = challenges[(currentIndex + offset) % challenges.length];
      if (!candidate.completed) {
        setTodayChallengeId(candidate.id);
        return;
      }
    }
    const next = challenges[(currentIndex + 1) % challenges.length];
    setTodayChallengeId(next.id);
  };

  // Swap a challenge card in-place with another random incomplete challenge.
  const handleRerollChallengeCard = (challengeId) => {
    setChallenges((prev) => {
      const current = prev.find((c) => c.id === challengeId);
      const incompletePool = prev.filter(
        (c) => c.id !== challengeId && !c.completed
      );
      if (!current || incompletePool.length === 0) return prev;
      const replacement =
        incompletePool[Math.floor(Math.random() * incompletePool.length)];

      return prev.map((item) => {
        if (item.id === challengeId) {
          return {
            ...replacement,
            id: current.id,
            completed: false,
          };
        }
        if (item.id === replacement.id) {
          return {
            ...current,
            id: replacement.id,
          };
        }
        return item;
      });
    });
  };

  const handleToggleTask = (projectId, taskId) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
            ...project,
            tasks: project.tasks.map((task) =>
              task.id === taskId
                ? { ...task, completed: !task.completed }
                : task
            ),
          }
          : project
      )
    );
  };

  const handleSaveProject = (projectData) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === projectData.id);
      if (exists) {
        return prev.map((p) =>
          p.id === projectData.id ? { ...p, ...projectData } : p
        );
      }
      return [{ ...projectData, tasks: [] }, ...prev];
    });
  };

  const handleAddTask = (projectId, newTask) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, tasks: [...project.tasks, newTask] }
          : project
      )
    );
  };

  const handleUpdateSettings = (partial) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const handleNavigate = (nextPage) => {
    if (nextPage === activePage) return;
    setActivePage(nextPage);
  };

  const isHome = activePage === 'home';
  const dockConfig = DOCK_CONFIG[activePage];

  return (
    <div className="dose-backdrop h-screen w-screen flex overflow-hidden bg-background text-foreground transition-colors duration-200">
      <main
        className={`flex-1 h-full overflow-x-hidden ${
          isHome
            ? 'overflow-hidden p-0'
            : 'overflow-y-auto px-6 py-7 pb-28 lg:px-10 lg:py-8 lg:pb-28'
        }`}
      >
        {activePage === 'home' && (
          <Home
            todayChallenge={todayChallenge}
            onToggleChallenge={handleToggleChallenge}
            onRerollTodayChallenge={handleRerollTodayChallenge}
            projects={projects}
            challengesCompletedCount={completedChallenges.length}
            projectTasksCompletedCount={completedTasks.length}
            totalMinutesSpent={totalMinutesSpent}
            onToggleTask={handleToggleTask}
            onStartFiveMinute={setFiveMinuteItem}
            onOpenCreateProject={() =>
              setProjectModalState({ isOpen: true, project: null })
            }
            onOpenAddTask={() =>
              setAddTaskModalState({
                isOpen: true,
                projectId: projects[0]?.id || null,
              })
            }
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'challenges' && (
          <DailyChallenges
            challenges={challenges}
            onToggleChallenge={handleToggleChallenge}
            onRerollChallenge={handleRerollChallengeCard}
            onStartFiveMinute={setFiveMinuteItem}
          />
        )}

        {activePage === 'projects' && (
          <MyProjects
            projects={projects}
            onOpenCreateProject={() =>
              setProjectModalState({ isOpen: true, project: null })
            }
            onOpenEditProject={(project) =>
              setProjectModalState({ isOpen: true, project })
            }
            onOpenAddTask={(projectId) =>
              setAddTaskModalState({ isOpen: true, projectId })
            }
            onToggleTask={handleToggleTask}
            onStartFiveMinute={setFiveMinuteItem}
          />
        )}

        {activePage === 'progress' && (
          <Progress
            challengesCompletedCount={completedChallenges.length}
            projectTasksCompletedCount={completedTasks.length}
            totalMinutesSpent={totalMinutesSpent}
          />
        )}

        {activePage === 'settings' && (
          <Settings
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
      </main>

      {!isHome && dockConfig && (
        <BottomDockNav
          leftItem={dockConfig.left}
          rightItem={dockConfig.right}
          onNavigate={handleNavigate}
        />
      )}

      {/* Modals */}
      <FiveMinuteModal
        item={fiveMinuteItem}
        onClose={() => setFiveMinuteItem(null)}
      />

      <CreateProjectModal
        isOpen={projectModalState.isOpen}
        initialProject={projectModalState.project}
        onClose={() => setProjectModalState({ isOpen: false, project: null })}
        onSave={handleSaveProject}
      />

      <AddTaskModal
        isOpen={addTaskModalState.isOpen}
        projects={projects}
        defaultProjectId={addTaskModalState.projectId}
        onClose={() => setAddTaskModalState({ isOpen: false, projectId: null })}
        onAddTask={handleAddTask}
      />
    </div>
  );
}

export default App;
