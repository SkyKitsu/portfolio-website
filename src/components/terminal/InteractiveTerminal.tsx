import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from 'motion/react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface TerminalLine {
  id: string;
  kind: 'command' | 'output';
  text: string;
}

const QUICK_COMMANDS = ['help', 'whoami', 'education', 'interests', 'projects', 'clear'] as const;

export function InteractiveTerminal() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const prefersReduced = useReducedMotion();

  const initialSequence: TerminalLine[] = useMemo(
    () => [
      { id: 'init-1-cmd', kind: 'command', text: 'whoami' },
      { id: 'init-1-out', kind: 'output', text: 'Muhammad Fikry' },
      { id: 'init-2-cmd', kind: 'command', text: 'education' },
      {
        id: 'init-2-out',
        kind: 'output',
        text:
          language === 'id'
            ? 'Mahasiswa S1 Informatika — UIN SMH Banten (IPK 3,82/4,00)'
            : 'Informatics Undergraduate — UIN SMH Banten (GPA 3.82/4.00)',
      },
      { id: 'init-3-cmd', kind: 'command', text: 'interests' },
      {
        id: 'init-3-out',
        kind: 'output',
        text: 'Software Engineering · Web Development · Mobile Apps · Internet of Things',
      },
      { id: 'init-4-cmd', kind: 'command', text: 'status' },
      { id: 'init-4-out', kind: 'output', text: 'Building. Learning. Improving.' },
    ],
    [language]
  );

  const [lines, setLines] = useState<TerminalLine[]>(() =>
    prefersReduced ? initialSequence : []
  );
  const [typingCommand, setTypingCommand] = useState<string>('');
  const [input, setInput] = useState('');
  const [introDone, setIntroDone] = useState(Boolean(prefersReduced));
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) {
      setLines(initialSequence);
      setTypingCommand('');
      setIntroDone(true);
      return;
    }

    setLines([]);
    setTypingCommand('');
    setIntroDone(false);
    let idx = 0;
    let charIdx = 0;
    let timerId: number | undefined;

    const runNext = () => {
      if (idx >= initialSequence.length) {
        setTypingCommand('');
        setIntroDone(true);
        return;
      }

      const nextLine = initialSequence[idx];
      if (nextLine.kind === 'command') {
        if (charIdx < nextLine.text.length) {
          charIdx += 1;
          setTypingCommand(nextLine.text.slice(0, charIdx));
          timerId = window.setTimeout(runNext, 34);
          return;
        }
        setTypingCommand('');
        setLines((prev) => [...prev, nextLine]);
        idx += 1;
        charIdx = 0;
        timerId = window.setTimeout(runNext, 130);
        return;
      }

      setLines((prev) => [...prev, nextLine]);
      idx += 1;
      timerId = window.setTimeout(runNext, 180);
    };

    timerId = window.setTimeout(runNext, 160);
    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [initialSequence, prefersReduced]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  // Allowlisted static command handler — never executes arbitrary code or system commands
  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const responses: Record<string, string[]> = {
      help: [
        language === 'id'
          ? 'Perintah tersedia: help, whoami, education, interests, projects, status, clear'
          : 'Available commands: help, whoami, education, interests, projects, status, clear',
      ],
      whoami: [
        'Muhammad Fikry — Informatics Student & Aspiring Software Engineer (Bogor, Indonesia)',
      ],
      education: [
        language === 'id'
          ? 'S1 Informatika, UIN Sultan Maulana Hasanuddin Banten (Sep 2024 – Sekarang, IPK 3,82/4,00)'
          : 'B.S. in Informatics, UIN Sultan Maulana Hasanuddin Banten (Sep 2024 – Present, GPA 3.82/4.00)',
      ],
      interests: [
        'Software Engineering | Web Development | Mobile Application Development | Internet of Things',
      ],
      projects: [
        '1. Scholar Indo Web Application (/projects/scholar-indo)',
        '2. Falak Qibla Android App (/projects/falak-qibla)',
        '3. ESP32 Smart Parking System (/projects/smart-parking)',
        '4. Academic Information System - SIAKAD (/projects/siakad)',
        '5. LabBook FSains UI/UX Design (/projects/labbook-fsains)',
      ],
      status: ['Building. Learning. Improving.'],
    };

    const outputLines = responses[cmd] ?? [
      language === 'id'
        ? `Perintah tidak dikenali: "${cmd}". Ketik "help" untuk daftar perintah.`
        : `Command not found: "${cmd}". Type "help" for available commands.`,
    ];

    const ts = Date.now().toString(36);
    setLines((prev) => [
      ...prev,
      { id: `${ts}-cmd`, kind: 'command', text: cmd },
      ...outputLines.map((out, i) => ({
        id: `${ts}-out-${i}`,
        kind: 'output' as const,
        text: out,
      })),
    ]);
    setInput('');
  };

  return (
    <div
      className="flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--terminal-bg)] shadow-[var(--shadow-md)]"
      aria-label="Interactive portfolio terminal"
    >
      {/* Window Title Bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--terminal-header)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" aria-hidden="true" />
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
          <TerminalIcon className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
          {t('home.terminalTitle')}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>

      {/* Output Area */}
      <div
        ref={scrollContainerRef}
        className="h-64 sm:h-72 overflow-y-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--terminal-text)]"
      >
        {lines.map((line) =>
          line.kind === 'command' ? (
            <div key={line.id} className="mt-2 first:mt-0 flex items-start gap-2">
              <span className="select-none font-semibold text-[var(--accent-primary)]">$</span>
              <span className="font-semibold text-[var(--text-primary)]">{line.text}</span>
            </div>
          ) : (
            <div key={line.id} className="pl-4 text-[var(--text-secondary)] break-words">
              {line.text}
            </div>
          )
        )}
        {!introDone ? (
          <div className="mt-2 flex items-center gap-2">
            <span className="select-none font-semibold text-[var(--accent-primary)]">$</span>
            <span className="font-semibold text-[var(--text-primary)]">{typingCommand}</span>
            <span
              aria-hidden="true"
              className="terminal-cursor inline-block h-3.5 w-2 bg-[var(--accent-primary)]"
            />
          </div>
        ) : (
          <div className="mt-2 flex items-center gap-2">
            <span className="select-none font-semibold text-[var(--accent-primary)]">$</span>
            <span
              aria-hidden="true"
              className="terminal-cursor inline-block h-3.5 w-2 bg-[var(--accent-primary)]"
            />
          </div>
        )}
      </div>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--terminal-header)]/60 px-3 py-2">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="btn-interactive rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Command Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
        }}
        className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--terminal-bg)] px-4 py-2.5"
      >
        <label htmlFor="portfolio-terminal-input" className="sr-only">
          {t('home.terminalPlaceholder')}
        </label>
        <span className="select-none font-mono text-xs font-semibold text-[var(--accent-primary)]">
          $
        </span>
        <input
          id="portfolio-terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('home.terminalPlaceholder')}
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent font-mono text-xs sm:text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none"
        />
      </form>
    </div>
  );
}
