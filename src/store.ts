export interface Note {
  id: number;
  owner: string;
  text: string;
  createdAt: number;
}

/** Notes of each owner, newest first. */
const byOwner = new Map<string, Note[]>();
let nextId = 1;

export function addNote(owner: string, text: string, createdAt = Date.now()): Note {
  const note = { id: nextId++, owner, text, createdAt };
  const list = byOwner.get(owner) ?? [];
  const at = list.findIndex((n) => n.createdAt <= createdAt);
  list.splice(at === -1 ? list.length : at, 0, note);
  byOwner.set(owner, list);
  return note;
}

/** Newest first. The list is shared: do not change it. */
export function listNotes(owner: string): readonly Note[] {
  return byOwner.get(owner) ?? [];
}

export function clearNotes(): void {
  byOwner.clear();
  nextId = 1;
}
