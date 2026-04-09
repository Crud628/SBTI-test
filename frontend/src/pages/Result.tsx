import { useParams, useNavigate } from "react-router-dom";
import { personalities, personalityList } from "@/data/personalities";
import { FadeIn, Stagger, motion, fadeUp, scaleUp, fadeIn } from "@/components/MotionPrimitives";
import { useState } from "react";

const Result = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const personality = personalities[type?.toUpperCase() || ""] || personalities["MALO"];
  const compatible = personalities[personality.compatibleWith];
  const worst = personalities[personality.worstMatch];

  // Random match percentage between 85-99
  const matchPercent = 85 + Math.floor(Math.random() * 15);

  const handleShare = async () => {
    const shareText = `【SBTI人格测试】\n我的测试结果是：${personality.code} - ${personality.name}\n${personality.emoji} ${personality.core}\n「${personality.famousQuote}」\n\n快来测测你是什么类型！`;

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = shareText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="relative flex min-h-screen flex-col items-center bg-background"
      style={{ padding: "var(--spacing-2xl) var(--spacing-md)" }}
    >
      {/* Glow effects */}
      <div
        className="pointer-events-none absolute rounded-full blur-[150px]"
        style={{
          width: "500px",
          height: "500px",
          background: personality.color,
          opacity: 0.12,
          top: "-5%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <div className="relative z-10 w-full" style={{ maxWidth: "560px" }}>
        <Stagger className="flex flex-col items-center" stagger={0.12}>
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
              <span className="text-muted-foreground">你的 SBTI 人格类型</span>
            </div>
          </FadeIn>

          {/* Emoji */}
          <FadeIn variants={scaleUp}>
            <motion.div
              style={{ fontSize: "5rem", marginBottom: "var(--spacing-md)" }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {personality.emoji}
            </motion.div>
          </FadeIn>

          {/* Type code */}
          <FadeIn variants={fadeUp}>
            <h1
              className="font-bold tracking-tight"
              style={{
                fontSize: "clamp(3rem, 12vw, 5rem)",
                lineHeight: 1,
                marginBottom: "var(--spacing-xs)",
                background: `linear-gradient(135deg, ${personality.color}, var(--neon-cyan))`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {personality.code}
            </h1>
          </FadeIn>

          {/* Name & core */}
          <FadeIn variants={fadeUp}>
            <div className="text-center" style={{ marginBottom: "var(--spacing-lg)" }}>
              <div
                className="font-bold text-foreground"
                style={{
                  fontSize: "var(--font-size-headline)",
                  marginBottom: "var(--spacing-xs)",
                }}
              >
                {personality.name}
              </div>
              <div
                className="inline-flex items-center rounded-full"
                style={{
                  padding: "var(--spacing-xs) var(--spacing-md)",
                  fontSize: "var(--font-size-label)",
                  background: `color-mix(in oklch, ${personality.color} 15%, transparent)`,
                  color: personality.color,
                  border: `1px solid color-mix(in oklch, ${personality.color} 30%, transparent)`,
                }}
              >
                {personality.core}
              </div>
            </div>
          </FadeIn>

          {/* Match percentage */}
          <FadeIn variants={scaleUp}>
            <div
              className="text-center"
              style={{ marginBottom: "var(--spacing-xl)" }}
            >
              <div
                className="text-muted-foreground"
                style={{
                  fontSize: "var(--font-size-small)",
                  marginBottom: "var(--spacing-xs)",
                }}
              >
                匹配度
              </div>
              <div
                className="font-bold"
                style={{
                  fontSize: "var(--font-size-display)",
                  background: `linear-gradient(135deg, ${personality.color}, var(--neon-pink))`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                }}
              >
                {matchPercent}%
              </div>
            </div>
          </FadeIn>

          {/* Description card */}
          <FadeIn variants={fadeUp} className="w-full">
            <div
              className="rounded-xl border border-border bg-card"
              style={{
                padding: "var(--spacing-xl)",
                marginBottom: "var(--spacing-lg)",
              }}
            >
              <p
                className="text-foreground"
                style={{
                  fontSize: "var(--font-size-body)",
                  lineHeight: 1.8,
                }}
              >
                {personality.description}
              </p>
            </div>
          </FadeIn>

          {/* Quote */}
          <FadeIn variants={fadeIn} className="w-full">
            <div
              className="rounded-xl border-l-4 bg-card"
              style={{
                borderColor: personality.color,
                padding: "var(--spacing-lg) var(--spacing-xl)",
                marginBottom: "var(--spacing-lg)",
              }}
            >
              <p
                className="italic text-muted-foreground"
                style={{
                  fontSize: "var(--font-size-body)",
                  lineHeight: 1.6,
                }}
              >
                "{personality.famousQuote}"
              </p>
            </div>
          </FadeIn>

          {/* Traits */}
          <FadeIn variants={fadeUp} className="w-full">
            <div style={{ marginBottom: "var(--spacing-lg)" }}>
              <div
                className="text-muted-foreground"
                style={{
                  fontSize: "var(--font-size-label)",
                  marginBottom: "var(--spacing-sm)",
                }}
              >
                🏷️ 你的标签
              </div>
              <div className="flex flex-wrap" style={{ gap: "var(--spacing-xs)" }}>
                {personality.traits.map((trait, i) => (
                  <motion.span
                    key={trait}
                    className="rounded-full border border-border bg-secondary text-secondary-foreground"
                    style={{
                      padding: "var(--spacing-xs) var(--spacing-md)",
                      fontSize: "var(--font-size-label)",
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Compatibility */}
          <FadeIn variants={fadeUp} className="w-full">
            <div
              className="grid grid-cols-2"
              style={{
                gap: "var(--spacing-sm)",
                marginBottom: "var(--spacing-xl)",
              }}
            >
              {compatible && (
                <div
                  className="rounded-xl border border-border bg-card text-center"
                  style={{ padding: "var(--spacing-md)" }}
                >
                  <div style={{ fontSize: "1.5rem", marginBottom: "var(--spacing-xs)" }}>
                    {compatible.emoji}
                  </div>
                  <div
                    className="text-muted-foreground"
                    style={{ fontSize: "var(--font-size-small)", marginBottom: "2px" }}
                  >
                    最佳拍档
                  </div>
                  <div
                    className="font-bold text-foreground"
                    style={{ fontSize: "var(--font-size-label)" }}
                  >
                    {compatible.code} {compatible.name}
                  </div>
                </div>
              )}
              {worst && (
                <div
                  className="rounded-xl border border-border bg-card text-center"
                  style={{ padding: "var(--spacing-md)" }}
                >
                  <div style={{ fontSize: "1.5rem", marginBottom: "var(--spacing-xs)" }}>
                    {worst.emoji}
                  </div>
                  <div
                    className="text-muted-foreground"
                    style={{ fontSize: "var(--font-size-small)", marginBottom: "2px" }}
                  >
                    冤家对头
                  </div>
                  <div
                    className="font-bold text-foreground"
                    style={{ fontSize: "var(--font-size-label)" }}
                  >
                    {worst.code} {worst.name}
                  </div>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Action buttons */}
          <FadeIn variants={fadeUp} className="w-full">
            <div
              className="flex flex-col items-center"
              style={{ gap: "var(--spacing-sm)" }}
            >
              <motion.button
                className="w-full cursor-pointer rounded-xl font-bold text-primary-foreground"
                style={{
                  padding: "var(--spacing-md)",
                  fontSize: "var(--font-size-body)",
                  background: "linear-gradient(135deg, var(--neon-purple), var(--neon-pink))",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleShare}
              >
                {copied ? "✓ 已复制到剪贴板！" : "📋 复制结果分享给朋友"}
              </motion.button>

              <motion.button
                className="w-full cursor-pointer rounded-xl border border-border bg-card font-bold text-foreground"
                style={{
                  padding: "var(--spacing-md)",
                  fontSize: "var(--font-size-body)",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/test")}
              >
                🔄 不服？再测一次
              </motion.button>

              <motion.button
                className="cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
                style={{
                  marginTop: "var(--spacing-xs)",
                  fontSize: "var(--font-size-label)",
                }}
                onClick={() => navigate("/all")}
                whileHover={{ x: 4 }}
              >
                查看全部16种人格 →
              </motion.button>
            </div>
          </FadeIn>
        </Stagger>
      </div>

      {/* All types teaser at the bottom */}
      <div
        className="relative z-10 w-full"
        style={{
          maxWidth: "560px",
          marginTop: "var(--spacing-3xl)",
        }}
      >
        <FadeIn variants={fadeUp}>
          <div
            className="text-muted-foreground text-center"
            style={{
              fontSize: "var(--font-size-label)",
              marginBottom: "var(--spacing-md)",
            }}
          >
            其他人格类型
          </div>
          <div
            className="flex flex-wrap justify-center"
            style={{ gap: "var(--spacing-xs)" }}
          >
            {personalityList
              .filter((p) => p.code !== personality.code)
              .slice(0, 8)
              .map((p) => (
                <motion.button
                  key={p.code}
                  className="cursor-pointer rounded-full border border-border bg-card text-foreground"
                  style={{
                    padding: "var(--spacing-xs) var(--spacing-sm)",
                    fontSize: "var(--font-size-small)",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/result/${p.code}`)}
                >
                  {p.emoji} {p.code}
                </motion.button>
              ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Result;
