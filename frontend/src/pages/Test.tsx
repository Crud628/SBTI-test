import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "@/data/questions";
import { personalities } from "@/data/personalities";
import { FadeIn, motion, fadeUp } from "@/components/MotionPrimitives";
import { AnimatePresence } from "framer-motion";

const Test = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [direction, setDirection] = useState(1); // 1 forward, -1 backward
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleSelect = useCallback(
    (optionIndex: number) => {
      if (selectedOption !== null) return;
      setSelectedOption(optionIndex);

      const option = currentQuestion.options[optionIndex];

      // Remove previous answer scores if re-answering
      const newScores = { ...scores };
      if (answers[currentIndex] !== undefined) {
        const prevOption = currentQuestion.options[answers[currentIndex]];
        Object.entries(prevOption.scores).forEach(([type, score]) => {
          newScores[type] = (newScores[type] || 0) - score;
        });
      }

      // Add new scores
      Object.entries(option.scores).forEach(([type, score]) => {
        newScores[type] = (newScores[type] || 0) + score;
      });

      setScores(newScores);
      setAnswers({ ...answers, [currentIndex]: optionIndex });

      // Auto advance after short delay
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          setDirection(1);
          setCurrentIndex(currentIndex + 1);
          setSelectedOption(null);
        } else {
          // Calculate result
          const sortedTypes = Object.entries(newScores).sort(
            ([, a], [, b]) => b - a
          );
          const resultType = sortedTypes[0]?.[0] || "MALO";
          // Verify it exists
          const finalType = personalities[resultType] ? resultType : "MALO";
          navigate(`/result/${finalType}`, { replace: true });
        }
      }, 600);
    },
    [currentIndex, scores, answers, currentQuestion, navigate, selectedOption]
  );

  const handleBack = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(null);
    }
  }, [currentIndex]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <div
      className="relative flex min-h-screen flex-col items-center bg-background"
      style={{ padding: "var(--spacing-xl) var(--spacing-md)" }}
    >
      {/* Glow orb */}
      <div
        className="pointer-events-none absolute rounded-full blur-[100px]"
        style={{
          width: "300px",
          height: "300px",
          background: "var(--neon-purple)",
          opacity: 0.08,
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <div className="relative z-10 w-full" style={{ maxWidth: "640px" }}>
        {/* Header */}
        <FadeIn variants={fadeUp} once>
          <div style={{ marginBottom: "var(--spacing-xl)" }}>
            {/* Progress info */}
            <div
              className="flex items-center justify-between text-muted-foreground"
              style={{
                marginBottom: "var(--spacing-sm)",
                fontSize: "var(--font-size-label)",
              }}
            >
              <span>
                问题 <span className="text-primary font-bold">{currentIndex + 1}</span> / {questions.length}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>

            {/* Progress bar */}
            <div
              className="relative overflow-hidden rounded-full bg-card"
              style={{ height: "6px" }}
            >
              <motion.div
                className="absolute left-0 top-0 h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, var(--neon-purple), var(--neon-pink), var(--neon-cyan))",
                }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </FadeIn>

        {/* Question card with AnimatePresence */}
        <div className="relative" style={{ minHeight: "420px" }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Question text */}
              <div
                className="rounded-xl border border-border bg-card"
                style={{
                  padding: "var(--spacing-xl)",
                  marginBottom: "var(--spacing-lg)",
                }}
              >
                <div
                  className="text-muted-foreground"
                  style={{
                    fontSize: "var(--font-size-small)",
                    marginBottom: "var(--spacing-xs)",
                  }}
                >
                  Q{currentIndex + 1}
                </div>
                <h2
                  className="font-bold text-foreground"
                  style={{
                    fontSize: "var(--font-size-title)",
                    lineHeight: 1.4,
                  }}
                >
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Options */}
              <div
                className="flex flex-col"
                style={{ gap: "var(--spacing-sm)" }}
              >
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedOption === index;
                  const isPreviousAnswer = answers[currentIndex] === index && selectedOption === null;

                  return (
                    <motion.button
                      key={index}
                      className={`cursor-pointer rounded-xl border text-left transition-colors ${
                        isSelected
                          ? "border-primary bg-primary/10"
                          : isPreviousAnswer
                          ? "border-primary/50 bg-primary/5"
                          : "border-border bg-card hover:border-primary/40 hover:bg-card/80"
                      }`}
                      style={{
                        padding: "var(--spacing-md) var(--spacing-lg)",
                      }}
                      onClick={() => handleSelect(index)}
                      whileHover={selectedOption === null ? { scale: 1.01, x: 4 } : {}}
                      whileTap={selectedOption === null ? { scale: 0.99 } : {}}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08, duration: 0.3 }}
                    >
                      <div className="flex items-start" style={{ gap: "var(--spacing-sm)" }}>
                        <span
                          className={`flex-shrink-0 flex items-center justify-center rounded-full font-bold ${
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground"
                          }`}
                          style={{
                            width: "28px",
                            height: "28px",
                            fontSize: "var(--font-size-label)",
                          }}
                        >
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span
                          className="text-foreground"
                          style={{
                            fontSize: "var(--font-size-body)",
                            lineHeight: 1.5,
                            paddingTop: "2px",
                          }}
                        >
                          {option.text}
                        </span>
                      </div>

                      {/* Selection indicator */}
                      {isSelected && (
                        <motion.div
                          className="flex items-center text-primary"
                          style={{
                            marginTop: "var(--spacing-xs)",
                            marginLeft: "40px",
                            fontSize: "var(--font-size-small)",
                          }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          ✓ 已选择
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Back button */}
        {currentIndex > 0 && (
          <motion.button
            className="cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            style={{
              marginTop: "var(--spacing-lg)",
              fontSize: "var(--font-size-label)",
            }}
            onClick={handleBack}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ x: -4 }}
          >
            ← 上一题
          </motion.button>
        )}
      </div>
    </div>
  );
};

export default Test;
