import React, { useEffect, useState } from 'react';
import { Check, Copy, KeyRound, Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';

interface GeneratedTokenRecord {
  id: string;
  uid: string;
  code: string;
  token: string;
  createdAt: string;
}

const STORAGE_KEY = 'guide_gamer_token_history_v1';
const BANNER_IMAGE_SRC = '/assets/aistudio/Gemini_Generated_Image_owr573owr573owr5_0d4e3eef.jpeg';

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#EF4444"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      />
      <path fill="#FFFFFF" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#818CF8"
        d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        ry="5"
        fill="none"
        stroke="#F472B6"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="#F472B6" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="#F472B6" />
    </svg>
  );
}

export default function App() {
  const [uid, setUid] = useState('');
  const [giftCode, setGiftCode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentToken, setCurrentToken] = useState<string | null>(null);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState(false);
  const [history, setHistory] = useState<GeneratedTokenRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as GeneratedTokenRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const handleGenerateToken = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedUid = uid.trim();
    const trimmedCode = giftCode.trim();

    if (!trimmedUid || !trimmedCode) {
      setCurrentToken(null);
      setErrorMessage('Please enter both UID and Gift code.');
      return;
    }

    const token = `${trimmedUid}-${trimmedCode}-${Date.now().toString(36).toUpperCase()}`;
    setErrorMessage(null);
    setCurrentToken(token);
    setCopiedToken(null);

    const record: GeneratedTokenRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      uid: trimmedUid,
      code: trimmedCode,
      token,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setHistory((prev) => [record, ...prev].slice(0, 5));
  };

  const handleCopyToken = async (tokenValue: string) => {
    try {
      await navigator.clipboard.writeText(tokenValue);
      setCopiedToken(tokenValue);
      window.setTimeout(() => {
        setCopiedToken((prev) => (prev === tokenValue ? null : prev));
      }, 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = tokenValue;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedToken(tokenValue);
      window.setTimeout(() => {
        setCopiedToken((prev) => (prev === tokenValue ? null : prev));
      }, 2000);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    setCurrentToken(null);
    setErrorMessage(null);
  };

  return (
    <div
      className="min-h-screen text-[#e5e7eb] px-5 py-6 sm:px-10"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 50% 0%, #0d1c38 0%, #070e1d 55%, #060b16 100%)',
      }}
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Top Bar */}
        <header className="mb-14 flex items-center border-b border-white/[0.08] pb-4">
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-[15px] font-semibold tracking-tight text-[#f8fafc] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6b978] rounded-md"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.12] bg-[#101c34] text-[#cbd5e1]"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
              </svg>
            </span>
            <span>Forest Camp</span>
          </a>
        </header>

        {/* Main Two-Column Section */}
        <main className="mx-auto grid max-w-[1040px] grid-cols-1 gap-10 lg:grid-cols-[1.28fr_0.92fr] lg:items-start lg:gap-12">
          {/* Left Column: Giftcode Banner & Description */}
          <div>
            <div className="overflow-hidden rounded-[18px] border border-white/[0.14] bg-[#0b1528] shadow-[0_18px_48px_rgba(0,0,0,0.5)]">
              {!bannerError ? (
                <img
                  src={BANNER_IMAGE_SRC}
                  alt="Giftcode campfire banner"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="block aspect-[16/9] w-full scale-[1.92] object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#17253b] p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#f6b978]/30 bg-[#f6b978]/10 text-[#f6b978]">
                    <KeyRound className="h-6 w-6" />
                  </div>
                  <p className="text-lg font-semibold tracking-tight text-[#f9fafb]">
                    Giftcode Banner
                  </p>
                </div>
              )}
            </div>

            <p className="mt-5 max-w-[390px] text-[15px] leading-[1.6] text-[#94a3b8]">
              Enter your UID and the gift code you received to generate your Token ID.
            </p>
          </div>

          {/* Right Column: Generate Token ID Card */}
          <div>
            <section
              aria-labelledby="generator-heading"
              className="rounded-[18px] border border-white/[0.1] bg-[#0c1629]/95 p-7 shadow-[0_18px_48px_rgba(0,0,0,0.5)]"
            >
              <h1
                id="generator-heading"
                className="mb-5 text-[20px] font-bold tracking-tight text-[#f8fafc]"
              >
                Generate Token ID
              </h1>

              <form onSubmit={handleGenerateToken} noValidate>
                <div className="mb-4">
                  <label
                    htmlFor="uidInput"
                    className="mb-2 block text-[13px] font-semibold text-[#e2e8f0]"
                  >
                    UID
                  </label>
                  <input
                    id="uidInput"
                    type="text"
                    value={uid}
                    onChange={(e) => {
                      setUid(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Enter your UID"
                    autoComplete="off"
                    className="min-h-[46px] w-full rounded-[10px] border border-white/[0.12] bg-[#091223] px-4 py-3 text-[14px] text-white placeholder-[#64748b] outline-none transition-colors duration-150 focus:border-[#f6b978]"
                  />
                </div>

                <div className="mb-5">
                  <label
                    htmlFor="codeInput"
                    className="mb-2 block text-[13px] font-semibold text-[#e2e8f0]"
                  >
                    Gift code
                  </label>
                  <input
                    id="codeInput"
                    type="text"
                    value={giftCode}
                    onChange={(e) => {
                      setGiftCode(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Enter your gift code"
                    autoComplete="off"
                    className="font-mono-token min-h-[46px] w-full rounded-[10px] border border-white/[0.12] bg-[#091223] px-4 py-3 text-[14px] text-white placeholder-[#64748b] outline-none transition-colors duration-150 focus:border-[#f6b978]"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[46px] w-full cursor-pointer rounded-[10px] bg-[#f7ba78] px-4 py-3 text-[15px] font-bold text-[#111827] transition-colors duration-150 hover:bg-[#f9c68d] active:scale-[0.99] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6b978] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1629]"
                >
                  Generate Token ID
                </button>
              </form>

              {/* Validation Error */}
              {errorMessage && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-[10px] border border-red-400/20 bg-[#132038] px-3.5 py-2.5 text-[13px] text-[#fca5a5]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Generated Token Output */}
              {currentToken && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-[10px] border border-emerald-400/20 bg-[#132038] px-3.5 py-3 text-[14px] text-[#6ee7b7]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#6ee7b7]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Token ID</span>
                      </div>
                      <p className="font-mono-token break-all text-[13px] font-medium text-[#d1fae5]">
                        {currentToken}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyToken(currentToken)}
                      aria-label="Copy generated Token ID"
                      className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-emerald-300/25 bg-[#091223] px-2.5 py-1 text-xs font-semibold text-[#6ee7b7] transition-colors hover:bg-[#101e36] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6b978]"
                    >
                      {copiedToken === currentToken ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Social Links */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-[8px] border border-white/[0.1] bg-[#101b30] px-3.5 py-2 text-[13px] font-medium text-[#e2e8f0] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6b978]"
              >
                <YouTubeIcon />
                <span>YouTube</span>
              </a>

              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-[8px] border border-white/[0.1] bg-[#101b30] px-3.5 py-2 text-[13px] font-medium text-[#e2e8f0] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6b978]"
              >
                <DiscordIcon />
                <span>Discord</span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-[8px] border border-white/[0.1] bg-[#101b30] px-3.5 py-2 text-[13px] font-medium text-[#e2e8f0] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6b978]"
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </main>

        {/* Recent Generated Tokens (only appears after generating a token) */}
        {history.length > 0 && (
          <section
            aria-labelledby="recent-tokens-heading"
            className="mx-auto mt-12 max-w-[1040px] border-t border-white/[0.08] pt-7"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2
                id="recent-tokens-heading"
                className="text-sm font-semibold tracking-tight text-[#e2e8f0]"
              >
                Recent Token History
              </h2>
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0c1629] px-3 py-1 text-xs font-medium text-[#94a3b8] transition-colors hover:border-white/20 hover:text-white whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear History</span>
              </button>
            </div>

            <div className="divide-y divide-white/[0.06] overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#0c1629]">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-token truncate text-sm font-medium text-[#6ee7b7]">
                      {item.token}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#94a3b8]">
                      <span>UID: {item.uid}</span>
                      <span aria-hidden="true">·</span>
                      <span>Code: {item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.createdAt}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyToken(item.token)}
                    className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-white/[0.1] bg-[#101b30] px-3 py-1 text-xs font-semibold text-[#e2e8f0] transition-colors hover:border-[#f6b978]/50 hover:text-white whitespace-nowrap"
                  >
                    {copiedToken === item.token ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#6ee7b7]" aria-hidden="true" />
                        <span className="text-[#6ee7b7]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Token</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
