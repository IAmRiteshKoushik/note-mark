import { notesAtom, selectedNoteIndexAtom } from "@renderer/store"
import { useAtom, useAtomValue } from "jotai"

export const useNotesList = ({ onSelect }: { onSelect?: () => void }) => {

  const notes = useAtomValue(notesAtom);

  const [selectedNotesIdx, setSelectedNotesIdx] = useAtom(selectedNoteIndexAtom);

  // Higher Order Function :: takes an input and returns a function
  const handleNotesSelect = (index: number) => async () => {
    setSelectedNotesIdx(index);
    if (onSelect) {
      onSelect()
    }
  }

  return {
    notes,
    selectedNotesIdx,
    handleNotesSelect
  }
}
