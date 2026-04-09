import { useNavigate } from "react-router-dom";
import { FadeIn, Stagger, motion, fadeUp, scaleUp } from "@/components/MotionPrimitives";

const floatingEmojis = ["🎭", "💀", "💩", "🤡", "🐒", "🧊", "⚡", "🦥", "🍬", "😢", "✨", "🐺"];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background"
      style={{ padding: "var(--spacing-xl)" }}
    >
      {/* Floating emoji background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingEmojis.map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute select-none"
            style={{
              fontSize: `${1.5 + Math.random() * 2}rem`,
              left: `${5 + (i * 8) % 90}%`,
              top: `${10 + (i * 13) % 80}%`,
              opacity: 0.15,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, i % 2 === 0 ? 10 : -10, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute rounded-full blur-[120px]"
        style={{
          width: "400px",
          height: "400px",
          background: "var(--neon-purple)",
          opacity: 0.12,
          top: "-10%",
          right: "-5%",
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full blur-[120px]"
        style={{
          width: "350px",
          height: "350px",
          background: "var(--neon-cyan)",
          opacity: 0.1,
          bottom: "-10%",
          left: "-5%",
        }}
      />

      <Stagger className="relative z-10 flex flex-col items-center text-center" stagger={0.15}>
        {/* Badge */}
        <FadeIn variants={fadeUp}>
          <div
            className="inline-flex items-center rounded-full border border-border bg-card"
            style={{
              padding: "var(--spacing-xs) var(--spacing-md)",
              marginBottom: "var(--spacing-lg)",
              fontSize: "var(--font-size-label)",
            }}
          >
            <span style={{ marginRight: "var(--spacing-xs)" }}>🧠</span>
            <span className="text-muted-foreground">比MBTI更真实的人格测试</span>
          </div>
        </FadeIn>

        {/* Title */}
        <FadeIn variants={fadeUp}>
          <h1
            className="font-bold tracking-tight"
            style={{
              fontSize: "clamp(3rem, 10vw, 6rem)",
              lineHeight: 1.1,
              marginBottom: "var(--spacing-md)",
              letterSpacing: "var(--letter-spacing-tight)",
            }}
          >
            <span className="bg-gradient-to-r from-[var(--neon-purple)] via-[var(--neon-pink)] to-[var(--neon-cyan)] bg-clip-text text-transparent">
              SBTI
            </span>
            <br />
            <span className="text-foreground" style={{ fontSize: "0.5em" }}>
              人格测试
            </span>
          </h1>
        </FadeIn>

        {/* Subtitle */}
        <FadeIn variants={fadeUp}>
          <p
            className="mx-auto text-muted-foreground"
            style={{
              fontSize: "var(--font-size-title)",
              maxWidth: "500px",
              marginBottom: "var(--spacing-2xl)",
              lineHeight: 1.6,
            }}
          >
            测一测你是哪种<span className="text-primary font-semibold">整顿社会</span>的人格类型
            <br />
            <span style={{ fontSize: "var(--font-size-body)" }}>
              16种搞笑人格，总有一款属于你
            </span>
          </p>
        </FadeIn>

        {/* CTA Button */}
        <FadeIn variants={scaleUp}>
          <motion.button
            className="group relative cursor-pointer overflow-hidden rounded-full font-bold text-primary-foreground"
            style={{
              padding: "var(--spacing-md) var(--spacing-2xl)",
              fontSize: "var(--font-size-title)",
              background: "linear-gradient(135deg, var(--neon-purple), var(--neon-pink))",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/test")}
          >
            <span className="relative z-10">开始测试 →</span>
            <motion.div
              className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
              style={{
                background: "linear-gradient(135deg, var(--neon-pink), var(--neon-cyan))",
              }}
            />
          </motion.button>
        </FadeIn>

        {/* Stats */}
        <FadeIn variants={fadeUp}>
          <div
            className="flex items-center text-muted-foreground"
            style={{
              marginTop: "var(--spacing-xl)",
              gap: "var(--spacing-lg)",
              fontSize: "var(--font-size-label)",
            }}
          >
            <span>🔥 已有 <span className="text-primary font-semibold">128,964</span> 人完成测试</span>
            <span className="text-border">|</span>
            <span>⏱ 仅需 2 分钟</span>
          </div>
        </FadeIn>
      </Stagger>
    </div>
  );
};

export default Index;
