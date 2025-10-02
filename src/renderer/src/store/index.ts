import { NoteInfo } from "@shared/models";
import { atom } from "jotai";
import { notesMock } from "@/store/mocks";

export const notesAtom = atom<NoteInfo[]>(notesMock);

export const selectedNoteIndexAtom = atom<number | null>(null);

// read-only atom
export const selectedNoteAtom = atom((get) => {
  const notes = get(notesAtom);
  const selectedNoteIndex = get(selectedNoteIndexAtom);

  // Don't use !selectedNoteIndex as 0-based indexing will make it true
  if (selectedNoteIndex == null) return null;

  const selectedNote = notes[selectedNoteIndex];

  // If there is no content available then display the sample content
  return {
    ...selectedNote,
    content: `Hello from Note-${selectedNoteIndex}`
  }
});

// write-only atom
export const createEmptyNoteAtom = atom(null, (get, set) => {
  const notes = get(notesAtom)
  const title = `Note ${notes.length + 1}`

  const newNote: NoteInfo = {
    title,
    lastEditTime: Date.now()
  }

  // New note is always at index position 0
  set(notesAtom, [newNote, ...notes.filter((note) => note.title !== newNote.title)])
  // Index position 0 is now the selected index
  set(selectedNoteIndexAtom, 0)
})

export const deleteNoteAtom = atom(null, (get, set) => {
  const notes = get(notesAtom);
  const selectedNote = get(selectedNoteAtom);

  if (!selectedNote) return

  // Remove the note based on selected note's title
  set(notesAtom, notes.filter((note) => note.title !== selectedNote.title));
  // Remove the selected note's index and don't select anything
  set(selectedNoteIndexAtom, null);
});
