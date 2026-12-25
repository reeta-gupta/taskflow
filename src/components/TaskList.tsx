import type { Task } from '../types';
import { TaskCard } from './TaskCard';

export type TaskActions = {
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
};

type Props = TaskActions & { tasks: Task[] };

export function TaskList({ tasks, ...actions }: Props) {
  if (tasks.length === 0) return <p>No tasks here yet.</p>;

  return (
    <ul>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} {...actions} />
      ))}
    </ul>
  );
}