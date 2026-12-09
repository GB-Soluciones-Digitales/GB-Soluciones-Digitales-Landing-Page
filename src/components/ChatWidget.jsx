import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const SALUDO = { role: 'assistant', content: '¡Hola! Soy GiBi, el asistente virtual de GB Soluciones Digitales. ¿En qué te puedo ayudar hoy?' };
const MAX_CARACTERES = 1500; // el mismo límite que aplica el servidor
const HISTORIAL_KEY = 'gb_chat_historial';

// La charla sobrevive a una recarga, igual que la sesión que ya guarda el servidor.
function cargarMensajes() {
  try {
    const guardados = JSON.parse(sessionStorage.getItem(HISTORIAL_KEY));
    return Array.isArray(guardados) && guardados.length ? guardados : [SALUDO];
  } catch {
    return [SALUDO];
  }
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(cargarMensajes);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    let currentSession = sessionStorage.getItem('gb_chat_session');
    if (!currentSession) {
      currentSession = crypto.randomUUID();
      sessionStorage.setItem('gb_chat_session', currentSession);
    }
    setSessionId(currentSession);
  }, []);

  useEffect(() => {
    sessionStorage.setItem(HISTORIAL_KEY, JSON.stringify(messages));
  }, [messages]);

  // Auto-scroll al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Auto-focus en el input cuando se abre el chat
  useEffect(() => {
    if (!isLoading && isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading, isOpen]);

  useEffect(() => {
    const isMobile = window.innerWidth < 640;

    if (isOpen && isMobile) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch('https://botgbsolucionesdigitales-production.up.railway.app/api/chat-web', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(45000),
        body: JSON.stringify({
          session_id: sessionId,
          mensaje: userMsg
        })
      });

      if (!response.ok) throw new Error('Error en la red');
      
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.respuesta }]);
      
    } catch {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Hubo un error al conectar con el servidor. Por favor, intentá nuevamente.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Ventana de Chat */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] sm:inset-auto sm:bottom-24 sm:right-6 w-full h-[100dvh] sm:w-[380px] sm:h-[500px] bg-card sm:border sm:border-border sm:rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex-shrink-0 bg-primary text-primary-foreground p-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <span className="font-semibold text-sm">GiBi Asistente Virtual</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground/80 hover:text-white transition-colors p-2 -mr-2"
            >
              <X size={20} />
            </button>
          </div>

          {/* Área de mensajes */}
          <div className="flex-1 overflow-y-auto p-4 bg-muted/30 space-y-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm whitespace-pre-wrap break-words ${
                    msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-br-sm' 
                      : 'bg-background border border-border text-foreground rounded-bl-sm'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-background border border-border rounded-2xl px-4 py-3 rounded-bl-sm shadow-sm flex gap-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input de texto */}
          <p className="flex-shrink-0 px-4 py-1 bg-background border-t border-border text-[11px] text-center text-muted-foreground">
            Respuestas generadas por IA. No compartas datos sensibles.
          </p>
          <form onSubmit={sendMessage} className="flex-shrink-0 p-3 bg-background border-t border-border flex gap-2 items-center">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              maxLength={MAX_CARACTERES}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe tu mensaje..."
              className="flex-1 bg-muted text-foreground placeholder:text-muted-foreground px-4 py-3 sm:py-2 rounded-full text-base sm:text-sm outline-none focus:ring-1 focus:ring-primary"
            />
            <button 
              type="submit" 
              disabled={!inputValue.trim() || isLoading}
              className="bg-primary text-primary-foreground p-2 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center h-11 w-11 sm:h-10 sm:w-10 shrink-0"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-[90]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${isOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
        >
          <MessageCircle size={28} />
        </button>
      </div>
    </>
  );
}