import { useChecklist } from './hooks/useChecklist';
import { checklistData } from './data/checklistData';
import { Layout } from './components/Layout';
import { ProgressBar } from './components/ProgressBar';
import { Timeline } from './components/Timeline';
import { ChecklistSection } from './components/ChecklistSection';

function App() {
  const { checkedItems, toggleTask, calculateProgress } = useChecklist();

  // Flatten all tasks and subtasks to calculate total progress
  const allTaskIds = checklistData.flatMap(section =>
    section.tasks.flatMap(task => {
      const ids = [task.id];
      if (task.subtasks) {
        ids.push(...task.subtasks.map(st => st.id));
      }
      return ids;
    })
  );

  const progress = calculateProgress(allTaskIds.length, allTaskIds);

  return (
    <Layout>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>
            Welcome, Applicant!
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
            Track your journey to the Bachelor of Computer Science at JKU Linz.
          </p>
        </div>

        <ProgressBar progress={progress} />
        <Timeline />

        <div style={{ marginTop: '3rem' }}>
          {checklistData.map(section => (
            <ChecklistSection
              key={section.id}
              section={section}
              checkedItems={checkedItems}
              onToggle={toggleTask}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default App;
