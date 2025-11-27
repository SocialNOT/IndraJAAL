import { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  level?: "Basic" | "Intermediate" | "Advanced" | "Sage";
  onLevelChange?: () => void;
  children?: ReactNode;
};

export function ModuleHeader({ icon, title, subtitle, level, onLevelChange, children }: Props) {
  return (
    <div className="flex items-center gap-3">
      <motion.div
        className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-2xl"
        animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        {icon}
      </motion.div>

      <div className="flex-1">
        <h1 className="text-base font-semibold leading-tight">{title}</h1>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>

      {children}

      {level && onLevelChange && (
        <motion.button
          onClick={onLevelChange}
          className="rounded-full border px-3 py-1 text-xs"
          whileTap={{ scale: 0.95 }}
          animate={{ boxShadow: ["0 0 0 0 rgba(250,204,21,0.0)", "0 0 0 8px rgba(250,204,21,0.15)", "0 0 0 0 rgba(250,204,21,0.0)"] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeOut" }}
        >
          {level}
        </motion.button>
      )}
    </div>
  );
}
