import { useState, useCallback, useMemo } from "react";
import { ChatMessage, PersonalityProfile, ConversationState } from "../types";
import { generateSystemPrompt } from "../utils/systemPrompt";
import {
  analyzeVulnerability,
  determinePhase,
} from "../utils/vulnerabilityDetection";
import { api } from "../services/api";

interface UseChatConversationOptions {
  profile: PersonalityProfile;
}

export function useChatConversation({
  profile,
}: UseChatConversationOptions) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [conversationState, setConversationState] = useState<ConversationState>(
    {
      messageCount: 0,
      phase: "warmup",
      vulnerabilityScore: 0,
    }
  );

  const currentPhase = useMemo(() => {
    return determinePhase(
      conversationState.messageCount,
      conversationState.vulnerabilityScore
    );
  }, [conversationState.messageCount, conversationState.vulnerabilityScore]);

  const sendMessage = useCallback(
    async (content: string) => {
      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content,
      };

      const vulnerabilityAnalysis = analyzeVulnerability(content);

      const newMessageCount = conversationState.messageCount + 1;
      const newVulnerabilityScore = Math.min(
        1.0,
        conversationState.vulnerabilityScore +
          vulnerabilityAnalysis.score * 0.5
      );

      const newPhase = determinePhase(newMessageCount, newVulnerabilityScore);

      const updatedState: ConversationState = {
        messageCount: newMessageCount,
        phase: newPhase,
        vulnerabilityScore: newVulnerabilityScore,
      };

      setConversationState(updatedState);
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        const allMessages = [...messages, userMessage];

        const systemPrompt = generateSystemPrompt({
          profile,
          conversationState: updatedState,
        });

        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:3001/api"}/llm/completions`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${api.getToken()}`,
            },
            body: JSON.stringify({
              systemPrompt,
              messages: allMessages.map((m) => ({
                role: m.role,
                content: m.content,
              })),
            }),
          }
        );

        if (!response.ok) {
          throw new Error("LLM request failed");
        }

        const data = await response.json();
        const assistantContent = data.content || "...";

        const assistantMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: assistantContent,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        console.error("Chat error:", err);
        const errorMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "I'm having trouble connecting right now. Please try again later.",
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, profile, conversationState]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setConversationState({
      messageCount: 0,
      phase: "warmup",
      vulnerabilityScore: 0,
    });
  }, []);

  return {
    messages,
    sendMessage,
    isLoading,
    clearMessages,
    conversationState,
    currentPhase,
  };
}
