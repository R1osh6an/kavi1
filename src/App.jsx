import { useState, useMemo, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import "./App.css";

function TypeText({
  text,
  speed = 70,
  pause = 700,
  sound = true,
  className = "",
  onDone,
}) {
  const [out, setOut] = useState("");
  const [cursor, setCursor] = useState(true);
  const [isTyping, setIsTyping] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio("/assets/type.mp3");
    audioRef.current.volume = 0.15;
  }, []);

  useEffect(() => {
    let stopped = false;
    setOut("");
    setIsTyping(true);

    const sentences = text.split("\n\n");
    let sIndex = 0;
    let cIndex = 0;

    const type = () => {
      if (stopped) return;

      const current = sentences[sIndex];

      if (cIndex < current.length) {
        const ch = current.charAt(cIndex);
        setOut((p) => p + ch);

        if (sound && audioRef.current && ch !== " ") {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(() => {});
        }

        cIndex++;
      } else {
        sIndex++;
        cIndex = 0;

        if (sIndex >= sentences.length) {
          setIsTyping(false);
          onDone && onDone();
          return;
        }

        setOut((p) => p + "\n\n");
      }
    };

    const interval = setInterval(type, speed);
    return () => {
      stopped = true;
      clearInterval(interval);
    };
  }, [text, speed, pause, sound, onDone]);

  useEffect(() => {
    if (!isTyping) return;
    const c = setInterval(() => setCursor((p) => !p), 500);
    return () => clearInterval(c);
  }, [isTyping]);

  return (
    <div className={className} style={{ whiteSpace: "pre-line" }}>
      {out}
      {isTyping && <span className="cursor">{cursor ? "|" : " "}</span>}
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState("ask");
  const [noPos, setNoPos] = useState({ top: "70px", left: "160px" });
  const [noCount, setNoCount] = useState(0);
  const [showvarataaaBtn, setShowvarataaaBtn] = useState(false);
  const [giftDone, setGiftDone] = useState(false);
  const [varataaaDone, setvarataaaDone] = useState(false);

  const lock = useRef(false);
  const bgMusic = useRef(null);
  const musicStarted = useRef(false);

  const proposalVideos = [
    "/assets/propose1.mp4",
    "/assets/propose2.mp4",
    "/assets/propose3.mp4",
    "/assets/propose4.mp4",
    "/assets/propose5.mp4",
  ];

  useEffect(() => {
    bgMusic.current = new Audio("/assets/bg.mp3");
    bgMusic.current.loop = true;
    bgMusic.current.volume = 0.25;
  }, []);

  const startMusic = () => {
    if (musicStarted.current) return;
    musicStarted.current = true;
    bgMusic.current.play().catch(() => {});
  };

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }).map(() => ({
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
      })),
    []
  );

  const moveNo = () => {
    if (lock.current) return;
    lock.current = true;

    navigator.vibrate && navigator.vibrate(30);
    setNoCount((p) => p + 1);

    setTimeout(() => {
      lock.current = false;
    }, 900);

    const box = document.querySelector(".buttons");
    const yesBtn = document.querySelector(".yes");

    if (!box || !yesBtn) return;

    const b = box.getBoundingClientRect();
    const y = yesBtn.getBoundingClientRect();

    let x, yPos;

    do {
      x = Math.random() * (b.width - 100) + 10;
      yPos = Math.random() * (b.height - 50) + 10;
    } while (Math.hypot(b.left + x - y.left, b.top + yPos - y.top) < 90);

    setNoPos({ left: `${x}px`, top: `${yPos}px` });
  };

  const accept = () => {
    startMusic();

    confetti({
      particleCount: 220,
      spread: 90,
      shapes: ["heart"],
      colors: ["#ff4d6d", "#ff85a1", "#ffb3c6"],
    });

    setStage("after");
  };

  const currentProposal =
    noCount === 0
      ? "/assets/beforeyes.mp4"
      : proposalVideos[(noCount - 1) % proposalVideos.length];

  return (
    <div className="kadhali">
      {hearts.map((h, i) => (
        <div
          key={i}
          className="heart"
          style={{ left: h.left, animationDelay: h.delay }}
        >
          ❤️
        </div>
      ))}

      {stage === "ask" && (
        <div className="card">
          <TypeText text="💌 Will you be mine? 💍💖" speed={65} />

          <div className="media">
            <video src={currentProposal} autoPlay muted loop playsInline />
          </div>

          <div className="buttons">
            <button className="yes" onClick={accept}>
              YES 💖
            </button>

            <button
              className="no"
              style={noPos}
              onMouseEnter={moveNo}
              onTouchStart={(e) => {
                e.preventDefault();
                moveNo();
              }}
            >
              NO 💔
            </button>
          </div>
        </div>
      )}

      {stage === "after" && (
        <div className="card done">
          <div className="media">
            <video src="/assets/afteryes.mp4" autoPlay muted loop playsInline />
          </div>

          <TypeText
            text="You are officially my girlfriend 🤍"
            speed={75}
            onDone={() => setTimeout(() => setStage("gift"), 1800)}
          />
        </div>
      )}

      {stage === "gift" && (
        <div className="gift-card">
          <TypeText text="🎁 A Little From My Heart" speed={80} />

          <div className="gift-frame">
            <img src="/assets/mygirl.png" alt="" />
          </div>

          {!giftDone ? (
            <TypeText
              text={`You carry a calmness, a kindness, a warmth that feels rare — like an angel sent just to make this world a little softer. 🤍
And somewhere between our conversations, your smile, and your presence… my heart chose you without asking me.

There’s something about you that feels peaceful, something that feels like home.
Not everyone leaves an imprint on the soul, but you did — gently, beautifully, without even trying. 🌙

If I speak honestly, it comes from the deepest part of me:
I love you.
I love you to the very core of who I am. ❤️

Not a passing feeling.
Not a temporary emotion.
But something sincere, calm, and true — the kind that wishes to stand beside you, support you, laugh with you, and grow with you. 🌸

You’re not just special…
You’re rare.
You’re the kind of person people thank life for meeting.
My angel in human form. 😇`}
              speed={65}
              onDone={() => {
                setGiftDone(true);
                setShowvarataaaBtn(true);
              }}
            />
          ) : (
            <div style={{ whiteSpace: "pre-line" }}>
              You carry a calmness, a kindness, a warmth that feels rare — like an angel sent just to make this world a little softer. 🤍
And somewhere between our conversations, your smile, and your presence… my heart chose you without asking me.

There’s something about you that feels peaceful, something that feels like home.
Not everyone leaves an imprint on the soul, but you did — gently, beautifully, without even trying. 🌙

If I speak honestly, it comes from the deepest part of me:
I love you.
I love you to the very core of who I am. ❤️

Not a passing feeling.
Not a temporary emotion.
But something sincere, calm, and true — the kind that wishes to stand beside you, support you, laugh with you, and grow with you. 🌸

You’re not just special…
You’re rare.
You’re the kind of person people thank life for meeting.
My angel in human form. 😇
            </div>
          )}

          {showvarataaaBtn && (
            <button
              className="varataaa-btn"
              onClick={() => setStage("varataaa")}
            >
              byee 👋
            </button>
          )}
        </div>
      )}

      {stage === "varataaa" && (
        <div className="varataaa-page">
          <div className="media">
            <video src="/assets/varataaa.mp4" autoPlay muted loop playsInline />
          </div>

          {!varataaaDone ? (
            <TypeText
              text="Always wishing you happiness. Take care 🌸"
              speed={85}
              onDone={() => setvarataaaDone(true)}
            />
          ) : (
            <div style={{ whiteSpace: "pre-line" }}>
              Always wishing you happiness.
              {"\n\n"}Take care 🌸
            </div>
          )}
        </div>
      )}
    </div>
  );
}
