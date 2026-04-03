import React, { useState } from "react";
import { UIContext } from "./uiStore";

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  return (
    <UIContext.Provider
      value={{
        isEditing,
        setIsEditing,
        inputText,
        setInputText,
        isVoiceRecording,
        setIsVoiceRecording,
        isCameraOpen,
        setIsCameraOpen,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}
