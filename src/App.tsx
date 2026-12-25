import { useState } from 'react';
import { Header } from './components/Header';
import { AddTaskForm } from './components/AddTaskForm';
import { TaskBoard } from './components/TaskBoard';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Filter, Task } from './types';

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow-tasks', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTask = (title: string) =>
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title, done: false }]);

  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const renameTask = (id: string, title: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));

  return (
    <main>
      <Header openCount={tasks.filter((t) => !t.done).length} />
      <AddTaskForm onAdd={addTask} />
      <TaskBoard
        tasks={tasks}
        filter={filter}
        onFilterChange={setFilter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onRename={renameTask}
      />
    </main>
  );
}