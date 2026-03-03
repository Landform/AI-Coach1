import { useState, useCallback, useMemo } from "react";
import { ChatMessage, PersonalityProfile, ConversationState } from "../types";
import { generateSystemPrompt } from "../utils/systemPrompt";
import {
  analyzeVulnerability,
  determinePhase,
} from "../utils/vulnerabilityDetection";

interface UseChatConversationOptions {
  profile: PersonalityProfile;
  ollamaModel?: string;
}

export function useChatConversation({
  profile,
  ollamaModel = "mistral",
}: UseChatConversationOptions) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Conversation state tracking for phased depth
  const [conversationState, setConversationState] = useState<ConversationState>(
    {
      messageCount: 0,
      phase: "warmup",
      vulnerabilityScore: 0,
    }
  );

  // Compute current phase based on state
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

      // Analyze vulnerability of the new message
      const vulnerabilityAnalysis = analyzeVulnerability(content);

      // Update conversation state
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

        // Generate dynamic system prompt based on current state
        const systemPrompt = generateSystemPrompt({
          profile,
          conversationState: updatedState,
        });

        const response = await fetch("http://localhost:11434/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: ollamaModel,
            messages: [
              { role: "system", content: systemPrompt },
              ...allMessages.map((m) => ({ role: m.role, content: m.content })),
            ],
            stream: false,
          }),
        });

        if (!response.ok) {
          throw new Error("Ollama request failed");
        }

        const data = await response.json();
        const assistantContent = data.message?.content || "...";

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
            "I'm having trouble connecting. Is Ollama running? (ollama serve)",
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, profile, ollamaModel, conversationState]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    // Reset conversation state on clear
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
