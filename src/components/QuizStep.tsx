import { motion } from "framer-motion";
import { Check } from "lucide-react";

export type QuizOption = {
  id: string;
  label: string;
  description?: string;
};

type Props = {
  stepNumber: number;
  totalSteps: number;
  eyebrow?: string;
  question: string;
  options: QuizOption[];
  selected?: string;
  onSelect: (id: string) => void;
};

export function QuizStep({ stepNumber, totalSteps, eyebrow, question, options, selected, onSelect }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary">
        <span>Step {stepNumber} of {totalSteps}</span>
        {eyebrow && <span className="text-muted-foreground normal-case tracking-normal">· {eyebrow}</span>}
      </div>
      <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 leading-tight">{question}</h2>
      <div className="grid gap-3">
        {options.map((opt) => {
          const isActive = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={`group flex items-start gap-4 rounded-xl border p-5 text-left transition-all ${
                isActive
                  ? "border-primary bg-primary/10 shadow-[0_0_30px_-12px_hsl(var(--primary)/0.4)]"
                  : "border-border/50 bg-card/40 hover:border-primary/40 hover:bg-card/60"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border ${
                  isActive ? "border-primary bg-primary text-primary-foreground" : "border-border/70"
                }`}
              >
                {isActive && <Check className="h-3 w-3" />}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm md:text-base">{opt.label}</p>
                {opt.description && (
                  <p className="mt-1 text-xs md:text-sm text-muted-foreground">{opt.description}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}