import { TerminalWorkspace } from "./components/terminal-workspace";

export function App() {
  return (
    <div className="flex flex-col h-full">
      <TerminalWorkspace workspace="default" />
    </div>
  );
}
