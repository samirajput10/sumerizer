'use client';

import { cn } from "@/lib/utils";
import { Frown, Meh, Smile } from "lucide-react";
import type { AnalyzeSentimentOfInputTextOutput } from "@/ai/flows/analyze-sentiment-of-input-text";

type Sentiment = AnalyzeSentimentOfInputTextOutput['sentiment'];

const sentimentConfig = {
  positive: {
    label: "Positive",
    icon: Smile,
    className: "text-[#A3D18F] border-[#A3D18F]/50 bg-[#A3D18F]/10",
  },
  negative: {
    label: "Negative",
    icon: Frown,
    className: "text-destructive border-destructive/50 bg-destructive/10",
  },
  neutral: {
    label: "Neutral",
    icon: Meh,
    className: "text-muted-foreground border-muted-foreground/50 bg-muted-foreground/10",
  },
};

interface SentimentIndicatorProps {
  sentiment: Sentiment | null;
  className?: string;
}

export function SentimentIndicator({ sentiment, className }: SentimentIndicatorProps) {
  if (!sentiment) {
    return null;
  }

  const config = sentimentConfig[sentiment];
  const Icon = config.icon;

  return (
    <div className={cn("inline-flex items-center gap-3 rounded-full border px-4 py-2 text-base font-semibold transition-all", config.className, className)}>
      <Icon className="h-6 w-6" />
      <span>{config.label}</span>
    </div>
  );
}
