// src/components/features/chat/Types.ts

/* =========================
 * PAPEL DA MENSAGEM
 * ========================= */

export type ChatRole =
  | "user"        // entrada humana
  | "assistant"   // resposta da IA
  | "system"      // mensagens técnicas / invisíveis
  | "structure";  // organização do pensamento


/* =========================
 * FUNÇÃO SEMÂNTICA DA MENSAGEM
 * ========================= */

export type ChatMessageKind =
  | "input"        // texto livre do usuário
  | "question"     // pergunta direcionada
  | "explanation"  // explicação conceitual
  | "instruction"  // instruções / próximos passos
  | "decision"     // decisão tomada
  | "summary";     // resumo / consolidação


/* =========================
 * ESTADO COGNITIVO DA CONVERSA
 * ========================= */

export type CognitiveState =
  | "ideation"      // ideias soltas
  | "structuring"   // organização do pensamento
  | "analysis"      // análise profunda
  | "decision"      // escolha feita
  | "execution";    // plano de ação


/* =========================
 * MODELO PRINCIPAL DE MENSAGEM
 * ========================= */

export interface ChatMessage {
  id: string;                    // identificador único
  role: ChatRole;                // quem fala
  kind: ChatMessageKind;         // função da mensagem
  content: string;               // texto puro
  cognitiveState: CognitiveState;// estado mental no momento
  createdAt: number;             // timestamp (Date.now())
}


/* =========================
 * PAYLOAD DE ENVIO (INPUT)
 * ========================= */

export interface SendMessagePayload {
  content: string;
}


/* =========================
 * AÇÕES PRODUZIDAS PELA COGNIÇÃO
 * ========================= */

export type CognitionAction =
  | {
      type: "ADD_MESSAGE";
      message: ChatMessage;
    }
  | {
      type: "SET_COGNITIVE_STATE";
      state: CognitiveState;
    }
  | {
      type: "NO_OP";
    };


/* =========================
 * PROPS DO ChatView
 * ========================= */

export interface ChatViewProps {
  onSendMessage: (content: string) => void;
}


/* =========================
 * ESTADOS ASSÍNCRONOS
 * ========================= */

export interface ChatAsyncState {
  isSending: boolean;   // request para backend/LLM em andamento
  isTyping: boolean;    // LLM está respondendo
  error: string | null; // erro normalizado (timeout, 500, etc.)
}


/* =========================
 * ESTADO GLOBAL DO CHAT
 * ========================= */

export interface ChatState extends ChatAsyncState {
  messages: ChatMessage[];
  cognitiveState: CognitiveState;
}
