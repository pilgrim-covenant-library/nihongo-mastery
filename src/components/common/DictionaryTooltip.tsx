'use client';

/**
 * DictionaryTooltip - Shows word information on hover/click
 *
 * Features:
 * - Reading (furigana) display
 * - English meaning/gloss
 * - Part of speech
 * - Pitch accent visualization
 * - Link to external dictionary (Jisho)
 * - Audio playback for pronunciation
 */

import { ReactNode, useState } from 'react';
import { JapaneseChunk } from '@/types/content';
import { useTTS } from '@/lib/tts';
import { cn } from '@/lib/utils';
import { Volume2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';

// Part of speech labels
const POS_LABELS: Record<string, string> = {
  noun: 'Noun',
  verb: 'Verb',
  'verb-ichidan': 'Verb (Ichidan)',
  'verb-godan': 'Verb (Godan)',
  'verb-irregular': 'Verb (Irregular)',
  adj: 'Adjective',
  'adj-i': 'い-Adjective',
  'adj-na': 'な-Adjective',
  adv: 'Adverb',
  particle: 'Particle',
  punct: 'Punctuation',
  conj: 'Conjunction',
  pron: 'Pronoun',
  aux: 'Auxiliary',
  cop: 'Copula',
  prefix: 'Prefix',
  suffix: 'Suffix',
  counter: 'Counter',
  exp: 'Expression',
};

// Part of speech colors
const POS_COLORS: Record<string, string> = {
  noun: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  verb: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'verb-ichidan': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'verb-godan': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
  'verb-irregular': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  adj: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'adj-i': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'adj-na': 'bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200',
  adv: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  particle: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  default: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
};

// Pitch accent visualization
function PitchDisplay({ pattern, word }: { pattern?: string; word: string }) {
  if (!pattern) return null;

  // Pattern format: "LH", "HL", "LHL", etc.
  const chars = word.split('');
  const pitchChars = pattern.split('');

  return (
    <div className="flex items-end gap-px mt-1">
      {chars.map((char, i) => {
        const pitch = pitchChars[i] || pitchChars[pitchChars.length - 1];
        const isHigh = pitch === 'H';
        return (
          <div key={i} className="flex flex-col items-center">
            <div
              className={cn(
                'w-2 h-2 rounded-full mb-0.5',
                isHigh ? 'bg-red-500' : 'bg-blue-500'
              )}
            />
            <span className="text-xs font-japanese">{char}</span>
          </div>
        );
      })}
    </div>
  );
}

interface DictionaryTooltipProps {
  /** The Japanese chunk to display info for */
  chunk: JapaneseChunk;
  /** Additional vocabulary data */
  pitchAccent?: string;
  additionalMeanings?: string[];
  /** Tooltip vs popover mode */
  mode?: 'tooltip' | 'popover';
  /** Child element that triggers the tooltip */
  children: ReactNode;
  /** Additional class names */
  className?: string;
}

export function DictionaryTooltip({
  chunk,
  pitchAccent,
  additionalMeanings,
  mode = 'tooltip',
  children,
  className,
}: DictionaryTooltipProps) {
  const { speak, isSpeaking, isAvailable } = useTTS();
  const [isOpen, setIsOpen] = useState(false);

  // Skip punctuation
  if (chunk.pos === 'punct' || /^[。、！？「」『』（）…ー～]$/.test(chunk.jp)) {
    return <>{children}</>;
  }

  const posLabel = chunk.pos ? (POS_LABELS[chunk.pos] || chunk.pos) : undefined;
  const posColor = chunk.pos ? (POS_COLORS[chunk.pos] || POS_COLORS.default) : POS_COLORS.default;

  // Jisho search URL
  const jishoUrl = `https://jisho.org/search/${encodeURIComponent(chunk.jp)}`;

  const handleSpeak = () => {
    speak(chunk.jp);
  };

  const content = (
    <div className="space-y-2 min-w-[180px]">
      {/* Header: Japanese word + reading */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-lg font-japanese font-medium">{chunk.jp}</p>
          {chunk.romaji && (
            <p className="text-sm text-muted-foreground font-mono">{chunk.romaji}</p>
          )}
          {chunk.furigana && chunk.furigana !== chunk.romaji && (
            <p className="text-sm text-muted-foreground">{chunk.furigana}</p>
          )}
        </div>
        {isAvailable && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={handleSpeak}
            disabled={isSpeaking}
          >
            <Volume2 className={cn('h-4 w-4', isSpeaking && 'animate-pulse')} />
          </Button>
        )}
      </div>

      {/* Part of speech */}
      {posLabel && (
        <Badge variant="secondary" className={cn('text-xs', posColor)}>
          {posLabel}
        </Badge>
      )}

      {/* Meanings */}
      {(chunk.gloss || additionalMeanings) && (
        <div className="border-t pt-2">
          <p className="text-sm font-medium text-muted-foreground mb-1">Meaning</p>
          <p className="text-sm">{chunk.gloss}</p>
          {additionalMeanings && additionalMeanings.length > 0 && (
            <ul className="text-sm text-muted-foreground mt-1 space-y-0.5">
              {additionalMeanings.map((meaning, i) => (
                <li key={i}>• {meaning}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Pitch accent */}
      {pitchAccent && (
        <div className="border-t pt-2">
          <p className="text-sm font-medium text-muted-foreground mb-1">Pitch Accent</p>
          <PitchDisplay pattern={pitchAccent} word={chunk.jp} />
          <p className="text-xs text-muted-foreground mt-1">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 mr-1" />High
            <span className="inline-block w-2 h-2 rounded-full bg-blue-500 ml-2 mr-1" />Low
          </p>
        </div>
      )}

      {/* External link */}
      <div className="border-t pt-2">
        <a
          href={jishoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 inline-flex items-center gap-1"
        >
          Look up on Jisho
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );

  // Tooltip mode (hover) - simpler, faster
  if (mode === 'tooltip') {
    return (
      <TooltipProvider delayDuration={300}>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className={cn('cursor-help', className)}>{children}</span>
          </TooltipTrigger>
          <TooltipContent side="top" className="p-3">
            {content}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  // Popover mode (click) - more persistent
  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <span className={cn('cursor-pointer', className)}>{children}</span>
      </PopoverTrigger>
      <PopoverContent side="top" className="w-auto p-3">
        {content}
      </PopoverContent>
    </Popover>
  );
}

// Wrapper component for easy integration with ChunkDisplay
interface DictionaryChunkProps {
  chunk: JapaneseChunk;
  pitchAccent?: string;
  additionalMeanings?: string[];
  mode?: 'tooltip' | 'popover';
  jpSizeClass?: string;
  romajiSizeClass?: string;
  furiganaSizeClass?: string;
  showRomaji?: boolean;
  showFurigana?: boolean;
  className?: string;
}

export function DictionaryChunk({
  chunk,
  pitchAccent,
  additionalMeanings,
  mode = 'tooltip',
  jpSizeClass = 'text-2xl',
  romajiSizeClass = 'text-sm',
  furiganaSizeClass = 'text-xs',
  showRomaji = true,
  showFurigana = false,
  className,
}: DictionaryChunkProps) {
  const hasKanji = /[\u4e00-\u9faf]/.test(chunk.jp);
  const shouldShowFurigana = showFurigana && hasKanji && chunk.furigana;
  const isPunctuation = chunk.pos === 'punct' || /^[。、！？「」『』（）…ー～]$/.test(chunk.jp);

  // Punctuation renders inline without tooltip
  if (isPunctuation) {
    return (
      <span className={cn(jpSizeClass, 'font-japanese')}>
        {chunk.jp}
      </span>
    );
  }

  return (
    <DictionaryTooltip
      chunk={chunk}
      pitchAccent={pitchAccent}
      additionalMeanings={additionalMeanings}
      mode={mode}
      className={className}
    >
      <span
        className={cn(
          'flex flex-col items-center mx-0.5',
          'hover:bg-muted rounded px-0.5 transition-colors'
        )}
      >
        {/* Furigana (above kanji) */}
        {shouldShowFurigana && (
          <span
            className={cn(
              furiganaSizeClass,
              'text-muted-foreground leading-tight'
            )}
          >
            {chunk.furigana}
          </span>
        )}

        {/* Japanese text */}
        <span className={cn(jpSizeClass, 'font-japanese leading-tight')}>
          {chunk.jp}
        </span>

        {/* Romaji (below) */}
        {showRomaji && (
          <span
            className={cn(
              romajiSizeClass,
              'text-muted-foreground leading-tight font-mono'
            )}
          >
            {chunk.romaji}
          </span>
        )}
      </span>
    </DictionaryTooltip>
  );
}

export default DictionaryTooltip;
