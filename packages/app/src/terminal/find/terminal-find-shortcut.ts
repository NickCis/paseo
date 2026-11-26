export interface TerminalFindShortcutInput {
  active: boolean;
  /** When true, Ctrl+F opens Find off macOS; when false, Ctrl+Shift+F does. */
  overrideControlSequences?: boolean;
  /** Returns false when Find cannot open, so the key keeps its default action. */
  onShortcut(): boolean;
}

// Outside the web there is no document to listen on. An emulator that owns a
// keyboard asks for find through its `onFindRequest` prop instead.
export function useTerminalFindShortcut(_input: TerminalFindShortcutInput): void {}
