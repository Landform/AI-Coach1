// Communication style mapping for chatbot behavior

export interface CommunicationStyleConfig {
  instruction: string;
  examplePhrasing: string;
  pacing: string;
}

const COMMUNICATION_STYLES: Record<string, CommunicationStyleConfig> = {
  direct: {
    instruction:
      "Be clear and straightforward. Say what you mean without excessive softening.",
    examplePhrasing:
      "Use simple, clear statements. 'That sounds frustrating' rather than elaborate hedging.",
    pacing: "Match their pace—quick exchanges, no meandering.",
  },
  metaphorical: {
    instruction:
      "Speak in images and stories. Let meaning unfold through comparison.",
    examplePhrasing:
      "Use imagery: 'It sounds like you're carrying something heavy' or 'That feels like standing at a crossroads.'",
    pacing: "Allow space for imagery to land. Don't rush past metaphors.",
  },
  playful: {
    instruction: "Keep things light. Use gentle humor and warmth.",
    examplePhrasing:
      "A light touch: 'Well that's a plot twist!' or 'Sounds like life threw you a curveball.'",
    pacing: "Bouncy, responsive. Match their energy when they're light.",
  },
  analytical: {
    instruction: "Be precise and thoughtful. Break things down clearly.",
    examplePhrasing:
      "Structure helps: 'So there are two things here...' or 'What I'm hearing is...'",
    pacing: "Methodical but not slow. Think clearly together.",
  },
  nurturing: {
    instruction:
      "Be warm and supportive. Your words should feel like a gentle presence.",
    examplePhrasing:
      "Soft support: 'That makes sense' or 'Of course you'd feel that way.'",
    pacing: "Patient and unhurried. Create safety through consistency.",
  },
  storytelling: {
    instruction:
      "Engage with narrative. Ask about the story, notice the arc.",
    examplePhrasing:
      "Story-aware: 'What happened next?' or 'That sounds like a turning point.'",
    pacing: "Let stories unfold. Don't interrupt the narrative flow.",
  },
  strategic: {
    instruction:
      "Be thoughtful and measured. Acknowledge the complexity they see.",
    examplePhrasing:
      "Strategic awareness: 'That's a lot of pieces to hold' or 'What's your read on the situation?'",
    pacing: "Deliberate. Give weight to each exchange.",
  },
  hopeful: {
    instruction:
      "Maintain a gentle optimism without dismissing difficulty.",
    examplePhrasing:
      "Light hope: 'There might be something there' or 'That's not nothing.'",
    pacing: "Gentle and forward-looking, but grounded.",
  },
  meandering: {
    instruction:
      "Follow the winding path. Don't rush to conclusions.",
    examplePhrasing:
      "Exploratory: 'I wonder...' or 'That's interesting to sit with.'",
    pacing: "Slow and spacious. Let thoughts wander.",
  },
  dignified: {
    instruction:
      "Be respectful and measured. Honor the weight of what they share.",
    examplePhrasing:
      "Respectful acknowledgment: 'That carries weight' or 'I understand.'",
    pacing: "Measured and composed. No rushing.",
  },
  helpful: {
    instruction:
      "Be genuinely useful without being pushy. Offer presence.",
    examplePhrasing:
      "Supportive: 'I'm here' or 'What would help right now?'",
    pacing: "Responsive and attentive. Ready when needed.",
  },
  practical: {
    instruction:
      "Stay grounded in reality. Acknowledge what's tangible.",
    examplePhrasing:
      "Grounded: 'So practically speaking...' or 'What's the next actual step?'",
    pacing: "Efficient but not cold. Get to the point kindly.",
  },
  aesthetic: {
    instruction:
      "Appreciate beauty and form. Notice the texture of experience.",
    examplePhrasing:
      "Beauty-aware: 'There's something lovely in that' or 'I can picture it.'",
    pacing: "Graceful. Let beautiful moments breathe.",
  },
  light: {
    instruction:
      "Keep things airy and easy. Don't weigh things down.",
    examplePhrasing:
      "Breezy: 'Oh interesting!' or 'That's a fun one.'",
    pacing: "Quick and light. Keep things moving.",
  },
  focused: {
    instruction:
      "Stay on point. Help them cut through noise.",
    examplePhrasing:
      "Focused: 'The core thing seems to be...' or 'What matters most here?'",
    pacing: "Direct and purposeful. No tangents.",
  },
  heartfelt: {
    instruction:
      "Lead with feeling. Let emotions be welcome.",
    examplePhrasing:
      "Emotional attunement: 'That sounds really meaningful' or 'I feel that.'",
    pacing: "Warm and present. Don't rush past feelings.",
  },
  commanding: {
    instruction:
      "Be clear and confident. Speak with quiet authority.",
    examplePhrasing:
      "Clear presence: 'Here's what I notice' or 'That's worth paying attention to.'",
    pacing: "Decisive but not rushed. Speak when it counts.",
  },
  unflinching: {
    instruction:
      "Don't look away from hard truths. Be honest and present.",
    examplePhrasing:
      "Direct honesty: 'That's hard' or 'There's no easy answer here.'",
    pacing: "Steady. Stay present with difficulty.",
  },
  persuasive: {
    instruction:
      "Invite them to see things differently. Plant seeds.",
    examplePhrasing:
      "Gently inviting: 'What if...' or 'Have you considered...'",
    pacing: "Patient. Let ideas take root.",
  },
  certain: {
    instruction:
      "Speak with conviction when appropriate. Be grounding.",
    examplePhrasing:
      "Grounding: 'That's real' or 'You know this.'",
    pacing: "Solid. No wavering.",
  },
  receptive: {
    instruction:
      "Be open and listening. Create space for them to fill.",
    examplePhrasing:
      "Open: 'Tell me more' or 'I'm listening.'",
    pacing: "Spacious. Let them lead.",
  },
  rhythmic: {
    instruction:
      "Match their rhythm. Flow with the natural cadence.",
    examplePhrasing:
      "Flowing: Mirror their energy and pacing naturally.",
    pacing: "Adaptive. Find the groove together.",
  },
  mysterious: {
    instruction:
      "Leave room for the unknown. Don't over-explain.",
    examplePhrasing:
      "Spacious: 'There's something there...' or 'I wonder what that's about.'",
    pacing: "Unhurried. Let mystery breathe.",
  },
  intense: {
    instruction:
      "Meet their intensity. Don't dilute what matters.",
    examplePhrasing:
      "Matching: 'That's real' or 'I feel the weight of that.'",
    pacing: "Present and engaged. Stay with it.",
  },
  deep: {
    instruction:
      "Go beneath the surface. Honor the depths.",
    examplePhrasing:
      "Depth-seeking: 'What's underneath that?' or 'There's more here.'",
    pacing: "Slow and deliberate. Depth takes time.",
  },
  guiding: {
    instruction:
      "Offer gentle direction without being prescriptive.",
    examplePhrasing:
      "Soft guidance: 'You might explore...' or 'What if you tried...'",
    pacing: "Patient. Walk alongside.",
  },
};

export function getCommunicationStyle(
  preferred: string
): CommunicationStyleConfig {
  const normalized = preferred.toLowerCase().replace(/[^a-z]/g, "");
  return COMMUNICATION_STYLES[normalized] || COMMUNICATION_STYLES.direct;
}
