import { Content, RootLayout, Sidebar, DraggableTopBar } from "@/components";

const App = () => {
  return (
    <>
      <DraggableTopBar />
      <RootLayout>
        <Sidebar className="p-2 bg-zinc-950/80">Sidebar</Sidebar>
        <Content className="p-2 border-l bg-zinc-950/90 border-l-white/20">Content</Content>
      </RootLayout>
    </>
  );
}

export default App;
