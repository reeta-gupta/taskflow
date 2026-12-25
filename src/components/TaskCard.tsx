import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Task } from '../types';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
};

export function TaskCard({ task, onToggle, onDelete, onRename }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function save(e: FormEvent) {
    e.preventDefault();
    if (draft.trim()) onRename(task.id, draft.trim());
    setEditing(false);
  }

  return (
    <li>
      <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
      {editing ? (
        <form onSubmit={save}>
          <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit">Save</button>
        </form>
      ) : (
        <span className={task.done ? 'done' : ''}>{task.title}</span>
      )}
      {!editing && (
        <button onClick={() => { setDraft(task.title); setEditing(true); }}>Edit</button>
      )}
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}