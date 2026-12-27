export interface Note {
  id: number;
  owner: string;
  text: string;
  createdAt: number;
}

const notes: Note[] = [];
let nextId = 1;

export function addNote(owner: string, text: string, createdAt = Date.now()): Note {
  if (!text.trim()) throw new Error("A note needs text");
  if (text.length > 1000) throw new Error("A note can have at most 1000 characters");
  const note = { id: nextId++, owner, text, createdAt };
  notes.push(note);
  return note;
}

/** Newest first. */
export function listNotes(owner: string): Note[] {
  return notes.filter((n) => n.owner === owner).sort((a, b) => b.createdAt - a.createdAt);
}

export function clearNotes(): void {
  notes.length = 0;
  nextId = 1;
}
