import { useState, useCallback } from "react";
import { PersonalityProfile } from "../types";
import { generateSimpleSystemPrompt } from "../utils/systemPrompt";
import { api } from "../services/api";

interface UseChatOptions {
  profile: PersonalityProfile;
}

export function useReflection({ profile }: UseChatOptions) {
  const [isLoading, setIsLoading] = useState(false);

  const getReflection = useCallback(
    async (journalContent: string): Promise<string> => {
      setIsLoading(true);

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:3001/api"}/llm/completions`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${api.getToken()}`,
            },
            body: JSON.stringify({
              systemPrompt: generateSimpleSystemPrompt(profile),
              messages: [{ role: "user", content: journalContent }],
            }),
          }
        );

        if (!response.ok) {
          throw new Error("LLM request failed");
        }

        const data = await response.json();
        return data.content || "...";
      } catch (err) {
        console.error("Reflection error:", err);
        return "I'm having trouble connecting right now. Please try again later.";
      } finally {
        setIsLoading(false);
      }
    },
    [profile]
  );

  return { getReflection, isLoading };
}
