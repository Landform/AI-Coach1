import { useState, useCallback } from "react";
import { PersonalityProfile } from "../types";
import { generateSimpleSystemPrompt } from "../utils/systemPrompt";

interface UseChatOptions {
  profile: PersonalityProfile;
  ollamaModel?: string;
}

export function useReflection({
  profile,
  ollamaModel = "mistral",
}: UseChatOptions) {
  const [isLoading, setIsLoading] = useState(false);

  const getReflection = useCallback(
    async (journalContent: string): Promise<string> => {
      setIsLoading(true);

      try {
        const response = await fetch("http://localhost:11434/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: ollamaModel,
            messages: [
              { role: "system", content: generateSimpleSystemPrompt(profile) },
              { role: "user", content: journalContent },
            ],
            stream: false,
          }),
        });

        if (!response.ok) {
          throw new Error("Ollama request failed");
        }

        const data = await response.json();
        return data.message?.content || "...";
      } catch (err) {
        console.error("Reflection error:", err);
        return "I'm having trouble connecting. Is Ollama running? (ollama serve)";
      } finally {
        setIsLoading(false);
      }
    },
    [profile, ollamaModel],
  );

  return { getReflection, isLoading };
}
