import { useNavigate } from "react-router-dom";
import { personalityList } from "@/data/personalities";
import { FadeIn, Stagger, HoverLift, motion, fadeUp } from "@/components/MotionPrimitives";

const AllTypes = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen bg-background"
      style={{ padding: "var(--spacing-2xl) var(--spacing-md)" }}
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute rounded-full blur-[150px]"
        style={{
          width: "400px",
          height: "400px",
          background: "var(--neon-purple)",
          opacity: 0.08,
          top: "-5%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <div className="relative z-10 mx-auto" style={{ maxWidth: "960px" }}>
        {/* Header */}
        <FadeIn variants={fadeUp}>
          <div
            className="text-center"
            style={{ marginBottom: "var(--spacing-2xl)" }}
          >
            <h1
              className="font-bold text-foreground"
              style={{
                fontSize: "var(--font-size-headline)",
                marginBottom: "var(--spacing-sm)",
              }}
            >
              全部 <span className="text-primary">16</span> 种 SBTI 人格
            </h1>
            <p
              className="text-muted-foreground"
              style={{ fontSize: "var(--font-size-body)" }}
            >
              点击任意卡片查看详细解读
            </p>
          </div>
        </FadeIn>

        {/* Grid */}
        <Stagger
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
          style={{ gap: "var(--spacing-md)" }}
          stagger={0.06}
        >
          {personalityList.map((p) => (
            <HoverLift key={p.code} lift={-6}>
              <motion.div
                className="cursor-pointer rounded-xl border border-border bg-card"
                style={{ padding: "var(--spacing-lg)" }}
                onClick={() => navigate(`/result/${p.code}`)}
                whileTap={{ scale: 0.95 }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "var(--spacing-sm)" }}>
                  {p.emoji}
                </div>
                <div
                  className="font-bold"
                  style={{
                    fontSize: "var(--font-size-title)",
                    color: p.color,
                    marginBottom: "2px",
                  }}
                >
                  {p.code}
                </div>
                <div
                  className="font-semibold text-foreground"
                  style={{
                    fontSize: "var(--font-size-body)",
                    marginBottom: "var(--spacing-xs)",
                  }}
                >
                  {p.name}
                </div>
                <div
                  className="text-muted-foreground"
                  style={{
                    fontSize: "var(--font-size-small)",
                    lineHeight: 1.4,
                  }}
                >
                  {p.core}
                </div>
              </motion.div>
            </HoverLift>
          ))}
        </Stagger>

        {/* Back button */}
        <FadeIn variants={fadeUp}>
          <div
            className="flex justify-center"
            style={{ marginTop: "var(--spacing-2xl)" }}
          >
            <motion.button
              className="cursor-pointer rounded-full font-bold text-primary-foreground"
              style={{
                padding: "var(--spacing-md) var(--spacing-2xl)",
                fontSize: "var(--font-size-body)",
                background: "linear-gradient(135deg, var(--neon-purple), var(--neon-pink))",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/")}
            >
              ← 返回首页
            </motion.button>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default AllTypes;
