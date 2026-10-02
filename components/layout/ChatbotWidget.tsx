"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Link2, Loader2, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { authService } from "@/lib/auth/authService";
import { getVocationalChatHistory, sendVocationalChatMessage } from "@/lib/chasideApi";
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
  "/platform/questionnaire",
  "/platform/chaside",
];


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
    <div
      className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
        message.role === "assistant"
          ? "mr-auto border border-outline-variant/60 bg-surface-container-low text-on-background"
          : "ml-auto bg-gradient-to-r from-primary to-tertiary text-[#021026]"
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
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {displayedContent}
          </ReactMarkdown>

          {shouldAnimate &&
          displayedContent.length < message.content.length ? (
            <span className="ml-1 inline animate-pulse text-tertiary">
              ▌
            </span>
          ) : null}
        </div>
      ) : (
        <div className="whitespace-pre-wrap">{displayedContent}</div>
      )}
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
        "Hola. Soy tu asistente vocacional. Puedo ayudarte a interpretar tus resultados, comparar carreras y aterrizar tu perfil a opciones de estudio.",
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
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isHidden = CHATBOT_HIDDEN_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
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
    setCanChat(authService.isAuthenticated());
  }, [pathname, isOpen]);

  useEffect(() => {
    if (!isOpen || !canChat) return;

    let cancelled = false;
    const loadHist = async () => {
      setLoadingHistory(true);
      try {
        const history = await getVocationalChatHistory();
        if (cancelled) return;
        setConversationHistory(history.conversations);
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

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedMessage = input.trim();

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
      const response = await sendVocationalChatMessage({ message: trimmedMessage });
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

  if (isHidden) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div className="w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-3xl border border-primary/20 bg-surface-container/95 shadow-2xl shadow-black/40 backdrop-blur-xl">

          {/* HEADER */}
          <div className="flex items-start justify-between gap-4 border-b border-outline-variant/50 px-5 py-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="h-4 w-4 text-tertiary" />
                Chat vocacional
              </div>

              <p className="mt-1 text-xs text-on-surface-variant">
                {canChat
                  ? "Usa tus resultados reales para responder"
                  : "Inicia sesión para usar tus resultados"}
              </p>
            </div>

            <div className="flex items-center gap-1">
              {canChat && (
                <button
                  type="button"
                  onClick={() => setShowHistory(!showHistory)}
                  className="rounded-full p-1 text-xs text-on-surface-variant transition-colors hover:text-tertiary"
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
                className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-white"
                aria-label="Cerrar chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* CONTENIDO */}
          <div className="flex max-h-[70vh] flex-col">
            {showHistory ? (
              <div className="overflow-y-auto px-5 py-4 no-scrollbar">
                <h3 className="mb-3 text-sm font-semibold text-white">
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
                        className="w-full rounded-lg border border-outline-variant/30 bg-surface-container-high/30 px-3 py-2 text-left text-xs transition-colors hover:border-primary/20 hover:bg-surface-container-high/50"
                      >
                        <p className="line-clamp-1 font-semibold text-white">
                          {(conv.summary ||
                            conv.messages[0]?.content ||
                            "Chat"
                          )?.substring(0, 40)}
                          ...
                        </p>

                        <p className="text-on-surface-variant">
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
                  <p className="text-xs text-on-surface-variant">
                    Sin conversaciones aún
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-3 overflow-y-auto px-5 py-5 no-scrollbar">

                {!canChat ? (
                  <div className="rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4 text-sm text-amber-100">
                    Necesitas iniciar sesión para que este chat use tu
                    historial vocacional y tus resultados.

                    <button
                      type="button"
                      onClick={handleLoginNavigation}
                      className="mt-2 flex items-center gap-2 font-semibold text-amber-200 underline underline-offset-4"
                    >
                      <Link2 className="h-4 w-4" />
                      {authService.isAuthenticated()
                        ? "Ir al dashboard"
                        : "Ir al login"}
                    </button>
                  </div>
                ) : null}

                <div className="rounded-2xl border border-primary/15 bg-surface-container-high/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tertiary">
                    Enfoque
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    Solo respondo sobre orientación vocacional y uso el
                    contexto de tus resultados para darte recomendaciones y
                    comparaciones útiles.
                  </p>
                </div>

                {/* MENSAJES */}
                <div className="space-y-3">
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

                  <div ref={messagesEndRef} />
                </div>
              </div>
            )}

            {/* INPUT */}
            <div className="border-t border-outline-variant/50 px-4 py-4">
              {error ? (
                <p className="mb-3 text-xs text-red-300">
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
                  className="min-h-12 max-h-32 flex-1 resize-none rounded-2xl border border-outline-variant bg-surface-container-high px-4 py-3 text-sm text-white outline-none placeholder:text-on-surface-variant/70 focus:border-primary disabled:opacity-50"
                  disabled={!canChat || isSending}
                  rows={2}
                />

                <Button
                  type="submit"
                  disabled={!canChat || isSending || !input.trim()}
                  className="h-12 rounded-2xl bg-gradient-to-r from-primary to-tertiary px-4 text-[#021026] disabled:opacity-50"
                >
                  {isSending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      ) : null}

      {/* BOTÓN FLOTANTE */}
      {!isOpen && (
        <Button
          type="button"
          onClick={() => {
            setTypingMessageId(null);
            setShowHistory(false);
            setIsOpen((value) => !value);
          }}
          className="h-14 rounded-full border border-primary/25 bg-gradient-to-r from-primary to-tertiary px-5 text-sm font-semibold text-[#021026] shadow-xl shadow-primary/25 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/30"
        >
          <MessageCircle className="h-5 w-5" />
          Chat vocacional
        </Button>
      )}
    </div>
  );
}
