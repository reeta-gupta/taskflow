import type { Filter, Task } from '../types';
import { TaskList } from './TaskList';
import type { TaskActions } from './TaskList';

type Props = TaskActions & {
  tasks: Task[];
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
};

const filters: Filter[] = ['all', 'active', 'done'];

export function TaskBoard({ tasks, filter, onFilterChange, ...actions }: Props) {
  const visible = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  return (
    <section>
      {filters.map((f) => (
        <button key={f} aria-pressed={f === filter} onClick={() => onFilterChange(f)}>
          {f[0].toUpperCase() + f.slice(1)}
        </button>
      ))}
      <TaskList tasks={visible} {...actions} />
    </section>
  );
}