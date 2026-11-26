import { useEffect } from "react";
import { hasActiveOverlay } from "@/keyboard";
import { findShortcutPlatform, resolveTerminalFindShortcut } from "@/pane-find";
import { isImeComposingKeyboardEvent } from "@/utils/keyboard-ime";
import type { TerminalFindShortcutInput } from "./terminal-find-shortcut";

// Cmd/Ctrl+F opens find even when focus is outside the emulator.
export function useTerminalFindShortcut({
  active,
  onShortcut,
  overrideControlSequences = true,
}: TerminalFindShortcutInput): void {
  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || hasActiveOverlay() || isImeComposingKeyboardEvent(event))
        return;
      if (
        resolveTerminalFindShortcut(event, findShortcutPlatform(), overrideControlSequences) &&
        onShortcut()
      ) {
        event.preventDefault();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, onShortcut, overrideControlSequences]);
}
