"use client";

import { useState, useEffect, useCallback } from "react";

const HEART_EMOJIS = ["💖", "💕", "💗", "💓", "💝", "💘", "❤️", "🩷", "🌹"];
const MESSAGES = [
  "เธอคือคนพิเศษที่สุดในโลกของฉัน",
  "ทุกวันที่มีเธอคือวันที่ดีที่สุด",
  "หัวใจของฉันเต้นเพื่อเธอคนเดียว",
  "รักเธอมากกว่าที่คำพูดจะบรรยายได้",
  "เธอคือความหมายของคำว่า 'รัก'",
  "ขอบคุณที่เข้ามาเป็นส่วนหนึ่งของชีวิต",
];

interface FloatingHeart {
  id: number;
  emoji: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    const generated: FloatingHeart[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      left: Math.random() * 100,
      size: Math.random() * 24 + 14,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 8,
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  );
}

function Envelope({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={`envelope-wrapper ${isOpen ? "open" : ""}`}
      onClick={onClick}
    >
      <div className="envelope">
        <div className="envelope-flap" />
        <div className="envelope-body">
          <div className="envelope-letter">
            <p className="letter-icon">💌</p>
          </div>
        </div>
      </div>
      {!isOpen && (
        <p className="tap-hint">แตะเพื่อเปิดจดหมาย</p>
      )}
    </div>
  );
}

function LoveLetter() {
  const [currentMsg, setCurrentMsg] = useState(0);

  const nextMessage = useCallback(() => {
    setCurrentMsg((prev) => (prev + 1) % MESSAGES.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextMessage, 4000);
    return () => clearInterval(interval);
  }, [nextMessage]);

  return (
    <div className="love-letter">
      <div className="letter-header">
        <span className="letter-rose">🌹</span>
        <h2>ถึงคนที่รักที่สุด</h2>
        <span className="letter-rose">🌹</span>
      </div>

      <div className="letter-body">
        <p className="letter-greeting">สุขสันต์วันวาเลนไทน์นะคะ/ครับ 💕</p>

        <div className="letter-message-box">
          <p className="letter-message" key={currentMsg}>
            &ldquo;{MESSAGES[currentMsg]}&rdquo;
          </p>
        </div>

        <p className="letter-closing">
          วันนี้และทุกๆ วัน ฉันรักเธอ
        </p>
      </div>

      <div className="letter-footer">
        <div className="heart-divider">
          <span>💗</span>
          <span>💗</span>
          <span>💗</span>
        </div>
        <p className="letter-date">14 กุมภาพันธ์ 2569</p>
      </div>
    </div>
  );
}

function SparkleButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button className="sparkle-btn" onClick={onClick}>
      <span className="sparkle-btn-text">{children}</span>
    </button>
  );
}

export default function Home() {
  const [stage, setStage] = useState<"intro" | "envelope" | "letter">("intro");
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleEnvelopeOpen = () => {
    setTimeout(() => setStage("letter"), 800);
  };

  return (
    <div className="valentine-page">
      <FloatingHearts />

      <main className="valentine-main">
        {stage === "intro" && (
          <div className={`intro-section ${showContent ? "visible" : ""}`}>
            <div className="big-heart-pulse">💖</div>
            <h1 className="valentine-title">Happy Valentine&apos;s Day</h1>
            <p className="valentine-subtitle">มีอะไรพิเศษรอเธออยู่...</p>
            <SparkleButton onClick={() => setStage("envelope")}>
              เปิดเซอร์ไพรส์ 🎁
            </SparkleButton>
          </div>
        )}

        {stage === "envelope" && (
          <div className="envelope-section">
            <Envelope
              isOpen={false}
              onClick={handleEnvelopeOpen}
            />
          </div>
        )}

        {stage === "letter" && (
          <div className="letter-section">
            <LoveLetter />
            <SparkleButton onClick={() => setStage("intro")}>
              กลับไปดูอีกครั้ง 💕
            </SparkleButton>
          </div>
        )}
      </main>
    </div>
  );
}
