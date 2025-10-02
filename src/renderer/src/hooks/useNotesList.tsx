import { notesAtom } from "@renderer/store"
import { useAtomValue } from "jotai"

export const useNotesList = () => {
  const notes = useAtomValue(notesAtom);
}
