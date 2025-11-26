"use client";

import { motion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { MessageCircle } from 'lucide-react';

type Props = { themeId: string };

export function FloatingOrb({ themeId }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <motion.button
      className="fixed bottom-20 right-4 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
      initial={{ y: 50, opacity: 0 }}
      animate={{
        y: [0, -5, 0],
        opacity: 1,
        boxShadow: [
          "0 0 0 0px hsl(var(--primary) / 0.4)",
          "0 0 0 12px hsl(var(--primary) / 0.0)",
          "0 0 0 0px hsl(var(--primary) / 0.4)"
        ]
      }}
      transition={{ 
        y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
        boxShadow: { repeat: Infinity, duration: 3, ease: "easeOut" },
        default: { duration: 0.5 }
      }}
      onClick={() => router.push(`${pathname}?mode=ask`)}
    >
      <MessageCircle className="w-7 h-7" />
    </motion.button>
  );
}
