import { ActionButton, ActionButtonProps } from "@/components";
import { createEmptyNoteAtom } from "@renderer/store";
import { useSetAtom } from "jotai";
import { LuNotebookPen } from "react-icons/lu";


export const NewNoteButton = ({ ...props }: ActionButtonProps) => {
  const createEmptyNote = useSetAtom(createEmptyNoteAtom)

  return <ActionButton onClick={createEmptyNote} {...props}>
    <LuNotebookPen className="w-4 h-4 text-zinc-300" />
  </ActionButton>
}
