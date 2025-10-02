import { ComponentProps } from "react";
import { NotePreview } from "@/components";
import { twMerge } from "tailwind-merge";
import { useNotesList } from "@renderer/hooks/useNotesList";

export type NotePreviewListProp = ComponentProps<'ul'> & {
  onSelect?: () => void
}

export const NotePreviewList = ({
  onSelect,
  className,
  ...props
}: NotePreviewListProp) => {

  const { notes, selectedNotesIdx, handleNotesSelect } = useNotesList({ onSelect });

  if (notes.length === 0) {
    return <ul className={twMerge('text-center pt-4', className)} {...props}>
      <span>No Notes Yet!</span>
    </ul>
  }

  return (
    <ul className={className} {...props}>
      {notes.map((note, index) => (
        <NotePreview
          key={note.title + note.lastEditTime}
          isActive={selectedNotesIdx === index}
          onClick={handleNotesSelect(index)}
          {...note}
        />
      ))}
    </ul>
  );
}
