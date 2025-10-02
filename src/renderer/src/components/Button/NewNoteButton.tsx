import { ActionButton, ActionButtonProps } from "@/components";
import { LuNotebookPen } from "react-icons/lu";


export const NewNoteButton = ({ ...props }: ActionButtonProps) => {
  return <ActionButton {...props}>
    <LuNotebookPen className="w-4 h-4 text-zinc-300" />
  </ActionButton>
}
