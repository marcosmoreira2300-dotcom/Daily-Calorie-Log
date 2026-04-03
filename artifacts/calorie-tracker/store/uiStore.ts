import { createContext, useContext } from "react";

export interface UIState {
  isEditing: boolean;
  setIsEditing: (v: boolean) => void;
  inputText: string;
  setInputText: (v: string) => void;
  isVoiceRecording: boolean;
  setIsVoiceRecording: (v: boolean) => void;
  isCameraOpen: boolean;
  setIsCameraOpen: (v: boolean) => void;
}

export const UIContext = createContext<UIState | null>(null);

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI requires UIProvider");
  return ctx;
}
