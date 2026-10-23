"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, Compass, Link2, Loader2, Send, X } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { authService } from "@/lib/auth/authService";
import { getVocationalChatHistory, sendVocationalChatMessage } from "@/lib/chasideApi";
import { getStoredLastAssessment } from "@/lib/assessmentApi";
import { getChatSuggestions } from "@/vocational/chat/suggestions";
import type { VocationalArea } from "@/vocational/types";
import { usePathname, useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

type ChatConversation = {
  id: string;
  contextSignature: string;
  summary?: string | null;
  updatedAt?: string;
  messages: ChatMessage[];
};

type ChatBubbleProps = {
  message: ChatMessage;
  shouldAnimate?: boolean;
  onAnimationEnd?: () => void;
};

const CHATBOT_HIDDEN_PATHS = [
  "/",
  "/login",
  "/platform/questionnaire",
  "/platform/chaside",
  // Registro y recuperación de contraseña: el chat necesita sesión y el botón
  // taparía el formulario.
  "/login/register",
  "/login/forgot-password",
  "/login/reset-password",
  "/login/google-callback",
];

// En estas páginas el botón se muestra como una bolita con la carita de Mira,
// para no tapar el contenido (sobre todo en el celular).
const CHATBOT_COMPACT_PATHS = ["/login"];

function GuideCharacter({ compact = false }: { compact?: boolean }) {
  return <svg className={`guide-character ${compact ? "is-compact" : ""}`} viewBox="0 0 96 96" aria-hidden="true">
    <circle cx="48" cy="48" r="44" fill="#dfe8d8" />
    <path d="M19 75c13-14 24-13 31-24 7 10 17 11 28 24H19Z" fill="#315e51" opacity=".25" />
    <path d="M28 44c0-16 9-27 22-27s23 11 23 27v17c0 13-10 23-23 23S28 74 28 61V44Z" fill="#fffaf0" stroke="#7453a6" strokeWidth="3" />
    <path d="M29 46c1-18 10-29 23-29 10 0 18 7 21 18-10 2-18-1-24-8-4 9-11 15-20 19Z" fill="#7453a6" />
    <circle cx="40" cy="53" r="2.5" fill="#173f37" /><circle cx="59" cy="53" r="2.5" fill="#173f37" />
    <path d="M43 65c4 3 9 3 13 0" fill="none" stroke="#173f37" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M66 68c8-8 14-8 19-4v20H66V68Z" fill="#d7a565" />
    <circle cx="76" cy="72" r="7" fill="#fffaf0" stroke="#7453a6" strokeWidth="2" /><path d="m76 67 2 5-2 5-2-5 2-5Z" fill="#7453a6" />
  </svg>;
}


function ChatBubble({
  message,
  shouldAnimate = false,
  onAnimationEnd,
}: ChatBubbleProps) {
  const [displayedContent, setDisplayedContent] = useState(
    message.role === "assistant" && shouldAnimate ? "" : message.content,
  );

  useEffect(() => {
    if (message.role !== "assistant" || !shouldAnimate) {
      setDisplayedContent(message.content);
      return;
    }

    setDisplayedContent("");

    let index = 0;
    const text = message.content;

    const timer = window.setInterval(() => {
      index += 1;
      setDisplayedContent(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(timer);
        onAnimationEnd?.();
      }
    }, 18);

    return () => window.clearInterval(timer);
  }, [message.content, message.role, onAnimationEnd, shouldAnimate]);

  return (
    <div className={`guide-message ${message.role}`}>
      {message.role === "assistant" && <GuideCharacter compact />}
      <div
        className={`platform-chat-bubble max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          message.role === "assistant"
          ? "platform-chat-bubble-assistant mr-auto"
          : "platform-chat-bubble-user ml-auto"
      }`}
    >
      {message.role === "assistant" ? (
        <div
          className="
            prose prose-sm max-w-none text-on-background
            [&_p]:mb-3
            [&_p:last-child]:mb-0
            [&_strong]:font-semibold
            [&_strong]:text-white
            [&_ul]:mb-3
            [&_ul]:list-disc
            [&_ul]:pl-5
            [&_ul]:space-y-1
            [&_ol]:mb-3
            [&_ol]:list-decimal
            [&_ol]:pl-5
            [&_ol]:space-y-1
            [&_li]:pl-1
            [&_h1]:mb-3
            [&_h1]:text-base
            [&_h1]:font-bold
            [&_h2]:mb-2
            [&_h2]:text-base
            [&_h2]:font-semibold
            [&_h3]:mb-2
            [&_h3]:text-sm
            [&_h3]:font-semibold
            [&_blockquote]:my-3
            [&_blockquote]:border-l-2
            [&_blockquote]:border-tertiary
            [&_blockquote]:pl-3
            [&_table]:mb-3
            [&_table]:w-full
            [&_th]:border
            [&_th]:border-outline-variant
            [&_th]:px-2
            [&_th]:py-1
            [&_th]:text-left
            [&_td]:border
            [&_td]:border-outline-variant
            [&_td]:px-2
            [&_td]:py-1
          "
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{displayedContent}</ReactMarkdown>
          {shouldAnimate && displayedContent.length < message.content.length && (
            <span className="chat-typing-cursor" aria-hidden="true">|</span>
          )}
        </div>
      ) : (
        <div className="whitespace-pre-wrap">{displayedContent}</div>
      )}
      </div>
    </div>
  );
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "assistant-welcome",
      role: "assistant",
      content:
        "Hola. Soy Mira. Puedo ayudarte a interpretar tus resultados, comparar carreras y aterrizar tu perfil a opciones de estudio.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<ChatConversation[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [chatSuggestions, setChatSuggestions] = useState<string[]>(() => getChatSuggestions());
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const hasRestoredConversationRef = useRef(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHidden = CHATBOT_HIDDEN_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  const isCompactLauncher = CHATBOT_COMPACT_PATHS.includes(pathname);
  const [canChat, setCanChat] = useState(false);
  const authUser = authService.getUser();
  const authKey = authUser?.id ? String(authUser.id) : authUser?.email || "anonymous";

  const detectGender = (name?: string) => {
    if (!name) return "neutral";
    const lower = name.toLowerCase();
    const femaleNames = ["maría", "carmen", "rosa", "teresa", "ana", "sandra", "mónica", "patricia", "valentina"];
    const maleNames = ["juan", "josé", "carlos", "luis", "miguel", "francisco", "diego", "sergio", "alejandro"];
    if (femaleNames.some(f => lower.includes(f))) return "F";
    if (maleNames.some(m => lower.includes(m))) return "M";
    if (lower.endsWith("a") && !lower.endsWith("ma")) return "F";
    return lower.endsWith("o") ? "M" : "neutral";
  };

  const userGender = detectGender(authUser?.name);

  function handleLoginNavigation() {
    // Si la sesión ya existe, el chatbot no debe enviar al usuario otra vez
    // al formulario de login. Si no existe, guardamos el destino esperado.
    if (authService.isAuthenticated()) {
      router.push("/platform/dashboard");
      return;
    }

    router.push("/login?redirect=%2Fplatform%2Fdashboard");
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setTypingMessageId(null);
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const openChat = () => {
      setShowHistory(false);
      setIsOpen(true);
    };
    window.addEventListener("app:open-vocational-chat", openChat);
    return () => window.removeEventListener("app:open-vocational-chat", openChat);
  }, []);

  useEffect(() => {
    setCanChat(authService.isAuthenticated());
  }, [pathname, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const stored = getStoredLastAssessment();
    const results = (stored?.vocationalResults ?? []) as Array<{ area?: string; score?: number }>;
    const ranked = results
      .filter((result): result is { area: VocationalArea; score?: number } => Boolean(result.area && /^A(?:[1-9]|1[0-2])$/.test(result.area)))
      .sort((left, right) => (right.score ?? 0) - (left.score ?? 0));
    setChatSuggestions(getChatSuggestions(ranked[0]?.area, ranked[1]?.area));
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !canChat) return;

    let cancelled = false;
    const loadHist = async () => {
      setLoadingHistory(true);
      try {
        const history = await getVocationalChatHistory();
        if (cancelled) return;
        setConversationHistory(history.conversations);

        // La primera vez que se abre el chat, se retoma la conversación activa
        // del servidor en lugar de empezar vacío. Si el estudiante ya escribió
        // algo mientras cargaba el historial, se respeta lo que tiene en pantalla.
        if (!hasRestoredConversationRef.current) {
          hasRestoredConversationRef.current = true;
          const active = history.conversations.find((conversation) => conversation.id === history.activeConversationId);
          if (active && active.messages.length > 0) {
            setConversationId((current) => current ?? active.id);
            setMessages((current) => (current.length === 1 ? [current[0], ...active.messages] : current));
          }
        }
      } catch {
        if (!cancelled) {
          setError("No pudimos cargar el historial del chat.");
        }
      } finally {
        if (!cancelled) setLoadingHistory(false);
      }
    };
    void loadHist();
    return () => {
      cancelled = true;
    };
  }, [canChat, isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  async function sendMessage(rawMessage: string) {
    const trimmedMessage = rawMessage.trim();

    if (!trimmedMessage || isSending) {
      return;
    }

    if (!canChat) {
      setError("Inicia sesión para usar el chat vocacional con tus resultados.");
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedMessage,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError(null);
    setIsSending(true);

    try {
      const storedAssessment = getStoredLastAssessment();
      const response = await sendVocationalChatMessage({
        message: trimmedMessage,
        assessmentId:
          storedAssessment?.assessmentType === "VOCATIONAL_AREAS" &&
          storedAssessment.status.toUpperCase() === "COMPLETED"
            ? storedAssessment.id
            : undefined,
        conversationId: conversationId ?? undefined,
      });
      // El backend puede abrir una conversación nueva (por ejemplo, si cambiaron
      // los resultados del estudiante): los siguientes mensajes van a esa.
      if (response.conversationId) {
        setConversationId(response.conversationId);
      }
      const assistantMessageId = crypto.randomUUID();

      setMessages((current) => [
        ...current,
        {
          id: assistantMessageId,
          role: "assistant",
          content: response.answer,
        },
      ]);

      setTypingMessageId(assistantMessageId);
    } catch (chatError) {
      const message =
        chatError instanceof Error
          ? chatError.message
          : "No pudimos responder en este momento.";

      setError(message);

      const assistantMessageId = crypto.randomUUID();

      setMessages((current) => [
        ...current,
        {
          id: assistantMessageId,
          role: "assistant",
          content:
            "Ahora mismo no pude consultar tus resultados. Vuelve a intentar en unos segundos o completa tu evaluación si todavía no tienes datos.",
        },
      ]);

      setTypingMessageId(assistantMessageId);
    } finally {
      setIsSending(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendMessage(input);
  }

  if (isHidden) {
    return null;
  }

  return (
    <div className="platform-chat-widget fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div className="guide-chat platform-chat-panel w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden">

          {/* HEADER */}
          <header className="platform-chat-header flex items-start justify-between gap-4">
            <GuideCharacter />
            <div>
              <div className="platform-chat-title flex items-center gap-2">
                Mira
              </div>

              <small className="platform-chat-subtitle mt-1 text-xs">
                <i />
                {canChat
                  ? "Orientación para explorar tu mapa"
                  : "Inicia sesión para usar tus resultados"}
              </small>
            </div>

            <div className="flex items-center gap-1">
              {canChat && (
                <button
                  type="button"
                  onClick={() => setShowHistory(!showHistory)}
                  className="platform-chat-history rounded-full p-1 text-xs"
                  title="Ver historial"
                >
                  Ver Historial
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setTypingMessageId(null);
                  setIsOpen(false);
                  setShowHistory(false);
                }}
                className="platform-chat-close rounded-full p-2"
                aria-label="Cerrar chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* CONTENIDO */}
          <div className="platform-chat-content flex max-h-[70vh] flex-col">
            {showHistory ? (
              <div className="overflow-y-auto px-5 py-4 no-scrollbar">
                <h3 className="platform-chat-section-title mb-3 text-sm font-semibold">
                  Tus conversaciones ({conversationHistory.length})
                </h3>

                {loadingHistory ? (
                  <div className="flex justify-center py-6">
                    <Loader2 className="h-5 w-5 animate-spin text-tertiary" />
                  </div>
                ) : conversationHistory.length > 0 ? (
                  <div className="space-y-1">
                    {conversationHistory.map((conv) => (
                      <button
                        key={conv.id}
                        onClick={() => {
                          setConversationId(conv.id);
                          setMessages(
                            conv.messages.length > 0 ? conv.messages : [],
                          );
                          setShowHistory(false);
                        }}
                        className="platform-chat-history-item w-full rounded-lg px-3 py-2 text-left text-xs"
                      >
                        <p className="line-clamp-1 font-semibold">
                          {(conv.summary ||
                            conv.messages[0]?.content ||
                            "Chat"
                          )?.substring(0, 40)}
                          ...
                        </p>

                        <p className="platform-chat-muted">
                          {new Date(
                            conv.updatedAt || "",
                          ).toLocaleDateString("es-ES", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="platform-chat-muted text-xs">
                    Sin conversaciones aún
                  </p>
                )}
              </div>
            ) : (
              <div className="platform-chat-scroll space-y-3 overflow-y-auto px-5 py-5 no-scrollbar">

                {/* Debe ir primero: su margen negativo (globals.css) la pega al
                    encabezado; si va después de otro bloque, lo tapa. */}
                <div className="guide-context platform-chat-context rounded-2xl p-4">
                  <Compass size={16} />
                  <span>Conoce tu mapa, tus rutas y tus superhabilidades.</span>
                </div>

                {!canChat ? (
                  <div className="platform-chat-login rounded-2xl p-4 text-sm">
                    Necesitas iniciar sesión para que este chat use tu
                    historial vocacional y tus resultados.

                    <button
                      type="button"
                      onClick={handleLoginNavigation}
                        className="platform-chat-login-link mt-2 flex items-center gap-2 font-semibold underline underline-offset-4"
                    >
                      <Link2 className="h-4 w-4" />
                      {authService.isAuthenticated()
                        ? "Ir al dashboard"
                        : "Ir al login"}
                    </button>
                  </div>
                ) : null}

                {/* MENSAJES */}
                <div className="guide-messages space-y-3">
                  {messages.map((message) => (
                    <ChatBubble
                      key={message.id}
                      message={message}
                      shouldAnimate={
                        message.role === "assistant" &&
                        typingMessageId === message.id
                      }
                      onAnimationEnd={() => {
                        setTypingMessageId((current) =>
                          current === message.id ? null : current,
                        );
                      }}
                    />
                  ))}

                  {isSending && <div className="guide-message assistant"><GuideCharacter compact /><p className="typing-dots"><i /><i /><i /></p></div>}

                  <div ref={messagesEndRef} />
                </div>

              </div>
            )}

            {/* INPUT */}
            <div className="platform-chat-composer px-4 py-4">
              {messages.length === 1 && !showHistory && (
                <div className="guide-suggestions">
                  {chatSuggestions.map((suggestion) => (
                    <button type="button" key={suggestion} onClick={() => void sendMessage(suggestion)} disabled={isSending}>
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              {error ? (
                <p className="platform-chat-error mb-3 text-xs">
                  {error}
                </p>
              ) : null}

              <form
                onSubmit={handleSubmit}
                className="flex items-end gap-2"
              >
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      event.currentTarget.form?.requestSubmit();
                    }
                  }}
                  placeholder={
                    canChat
                      ? "Pregúntame sobre carreras, fortalezas o tu resultado..."
                      : "Inicia sesión para consultar tu perfil vocacional"
                  }
                  className="platform-chat-input min-h-12 max-h-32 flex-1 resize-none rounded-2xl px-4 py-3 text-sm outline-none disabled:opacity-50"
                  disabled={isSending}
                  rows={2}
                />

                <Button
                  type="submit"
                  disabled={isSending || !input.trim()}
                  className="platform-chat-send h-12 rounded-2xl px-3 disabled:opacity-50"
                  aria-label="Enviar mensaje"
                  title="Enviar mensaje"
                >
                  {isSending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </form>
            </div>
            <div className="guide-disclaimer">Mira te orienta; la decisión siempre es tuya.</div>
          </div>
        </div>
      ) : null}

      {/* BOTÓN FLOTANTE */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setTypingMessageId(null);
            setShowHistory(false);
            setIsOpen((value) => !value);
          }}
          className={`guide-launcher platform-chat-launcher text-sm font-semibold transition-all hover:scale-105${isCompactLauncher ? " is-compact" : ""}`}
          aria-label="Pregúntale a Mira"
          title="Pregúntale a Mira"
        >
          <GuideCharacter compact />
          {!isCompactLauncher && (
            <>
              <span><small>¿Dudas sobre tu mapa?</small><strong>Pregúntale a Mira</strong></span>
              <ArrowRight size={18} />
            </>
          )}
        </button>
      )}
    </div>
  );
}
