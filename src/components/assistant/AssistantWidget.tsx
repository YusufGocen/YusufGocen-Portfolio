import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/Language';
import './assistant-widget.css';

export function AssistantWidget({ visible }: { visible: boolean }) {
  const { language } = useLanguage();
  const english = language === 'en';
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  const closePanel = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  const resetAndClosePanel = () => {
    setMounted(false);
    closePanel();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        launcher.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <aside
      hidden={!visible}
      className="portfolio-assistant"
      aria-label={english ? 'AI assistant' : 'Yapay zekâ asistanı'}
    >
      {mounted && (
        <section
          id="portfolio-assistant-panel"
          role="dialog"
          aria-label={
            english
              ? 'Chat with Yusuf’s assistant'
              : 'Yusuf’un asistanıyla sohbet'
          }
          className="portfolio-assistant-panel"
          hidden={!open}
        >
          <div className="portfolio-assistant-controls">
            <span>AI Assistant</span>
            <button
              type="button"
              onClick={closePanel}
              aria-label={english ? 'Minimize chat' : 'Sohbeti küçült'}
            >
              −
            </button>
            <button
              type="button"
              onClick={resetAndClosePanel}
              aria-label={english ? 'Close chat' : 'Sohbeti kapat'}
            >
              ×
            </button>
          </div>
          <iframe
            src="https://ai-yusuf-assistant.vercel.app/embed"
            title={english ? 'Yusuf’s AI Assistant' : 'Yusuf’un AI Asistanı'}
            className="portfolio-assistant-frame"
          />
        </section>
      )}
      <button
        ref={launcher}
        type="button"
        className="portfolio-assistant-launcher"
        aria-expanded={open}
        aria-controls="portfolio-assistant-panel"
        aria-label={
          open
            ? english
              ? 'Minimize assistant'
              : 'Asistanı küçült'
            : english
              ? 'Ask the assistant'
              : 'Asistana sor'
        }
        onClick={() => {
          if (open) closePanel();
          else {
            setMounted(true);
            setOpen(true);
          }
        }}
      >
        <img
          src={import.meta.env.BASE_URL + 'images/assistant/launcher.png'}
          alt=""
        />
        <span className="portfolio-assistant-label">
          {english ? 'Ask the assistant' : 'Asistana sor'}
        </span>
      </button>
    </aside>
  );
}
