import { useState } from 'react';
import type { FormEvent } from 'react';

type Props = { onAdd: (title: string) => void };

export function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // stop page reload
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task" />
      <button type="submit">Add</button>
    </form>
  );
}