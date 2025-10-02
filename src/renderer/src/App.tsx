import {
  Content,
  RootLayout,
  Sidebar,
  DraggableTopBar,
  ActionButtonRow,
  NotePreviewList,
  MarkdownEditor,
  FloatingNoteTitle,
} from "@/components";
import { useRef } from "react";

const App = () => {
  const contentContainerRef = useRef<HTMLDivElement>(null);

  // The scrollbar needs to be reset everytime the Content re-renders. So, a
  // functionis created and passed down in an optional-prop
  const resetScroll = () => {
    contentContainerRef.current?.scrollTo(0, 0)
  }

  return (
    <>
      <DraggableTopBar />
      <RootLayout>
        <Sidebar className="p-2 bg-zinc-950/80">
          <ActionButtonRow className="flex justify-between" />
          <NotePreviewList className="mt-3 space-y-1" onSelect={resetScroll} />
        </Sidebar>
        <Content ref={contentContainerRef} className="border-l bg-zinc-950/90 border-l-white/20">
          <FloatingNoteTitle className="pt-2" />
          <MarkdownEditor />
        </Content>
      </RootLayout>
    </>
  );
}

export default App;
