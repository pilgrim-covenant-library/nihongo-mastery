'use client';

/**
 * ChunkDisplay - Core component for displaying Japanese text with romaji
 *
 * This component renders Japanese text broken into chunks with:
 * - Romaji below each chunk (toggleable)
 * - Furigana above kanji (toggleable)
 * - English glosses on hover
 *
 * This is THE critical component for the non-negotiable romaji requirement.
 */

import { JapaneseChunk } from '@/types/content';
import { useAppStore } from '@/lib/stores/app-store';
import { cn } from '@/lib/utils';
import { DictionaryTooltip } from './DictionaryTooltip';

interface ChunkDisplayProps {
  /** The chunks to display */
  chunks: JapaneseChunk[];
  /** Override to show/hide romaji (uses global setting if not specified) */
  showRomaji?: boolean;
  /** Override to show/hide furigana (uses global setting if not specified) */
  showFurigana?: boolean;
  /** Text size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Compact mode (less spacing) */
  compact?: boolean;
  /** Interactive mode (hover effects, clickable) */
  interactive?: boolean;
  /** Called when a chunk is clicked */
  onChunkClick?: (chunk: JapaneseChunk, index: number) => void;
  /** Enable dictionary tooltip on hover */
  showDictionary?: boolean;
  /** Dictionary tooltip mode */
  dictionaryMode?: 'tooltip' | 'popover';
  /** Additional class names */
  className?: string;
}

export function ChunkDisplay({
  chunks,
  showRomaji: showRomajiProp,
  showFurigana: showFuriganaProp,
  size = 'md',
  compact = false,
  interactive = false,
  onChunkClick,
  showDictionary = false,
  dictionaryMode = 'tooltip',
  className,
}: ChunkDisplayProps) {
  const displaySettings = useAppStore((state) => state.displaySettings);

  // Use props if provided, otherwise use global settings
  const showRomaji = showRomajiProp ?? displaySettings.showRomaji;
  const showFurigana = showFuriganaProp ?? displaySettings.showFurigana;

  // Size classes for Japanese text
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  };

  // Size classes for romaji
  const romajiSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
  };

  // Size classes for furigana
  const furiganaSizeClasses = {
    sm: 'text-[10px]',
    md: 'text-xs',
    lg: 'text-sm',
    xl: 'text-base',
  };

  return (
    <div
      className={cn(
        'flex flex-wrap items-end',
        compact ? 'gap-0.5' : 'gap-1',
        className
      )}
    >
      {chunks.map((chunk, index) => (
        <ChunkItem
          key={`${chunk.jp}-${index}`}
          chunk={chunk}
          index={index}
          showRomaji={showRomaji}
          showFurigana={showFurigana}
          jpSizeClass={sizeClasses[size]}
          romajiSizeClass={romajiSizeClasses[size]}
          furiganaSizeClass={furiganaSizeClasses[size]}
          interactive={interactive}
          onChunkClick={onChunkClick}
          compact={compact}
          showDictionary={showDictionary}
          dictionaryMode={dictionaryMode}
        />
      ))}
    </div>
  );
}

interface ChunkItemProps {
  chunk: JapaneseChunk;
  index: number;
  showRomaji: boolean;
  showFurigana: boolean;
  jpSizeClass: string;
  romajiSizeClass: string;
  furiganaSizeClass: string;
  interactive: boolean;
  onChunkClick?: (chunk: JapaneseChunk, index: number) => void;
  compact: boolean;
  showDictionary: boolean;
  dictionaryMode: 'tooltip' | 'popover';
}

function ChunkItem({
  chunk,
  index,
  showRomaji,
  showFurigana,
  jpSizeClass,
  romajiSizeClass,
  furiganaSizeClass,
  interactive,
  onChunkClick,
  compact,
  showDictionary,
  dictionaryMode,
}: ChunkItemProps) {
  // Check if chunk contains kanji (needs furigana)
  const hasKanji = /[\u4e00-\u9faf]/.test(chunk.jp);
  const shouldShowFurigana = showFurigana && hasKanji && chunk.furigana;

  // Skip rendering punctuation romaji for cleaner display
  const isPunctuation = chunk.pos === 'punct' || /^[。、！？「」『』（）…ー～]$/.test(chunk.jp);

  const handleClick = () => {
    if (interactive && onChunkClick) {
      onChunkClick(chunk, index);
    }
  };

  // Punctuation renders inline without romaji
  if (isPunctuation) {
    return (
      <span className={cn(jpSizeClass, 'font-japanese')}>
        {chunk.jp}
      </span>
    );
  }

  const content = (
    <span
      className={cn(
        'flex flex-col items-center',
        interactive && 'cursor-pointer hover:bg-muted rounded px-0.5 transition-colors',
        showDictionary && 'cursor-help hover:bg-muted/50 rounded px-0.5 transition-colors',
        compact ? 'mx-0' : 'mx-0.5'
      )}
      onClick={handleClick}
      title={!showDictionary ? (chunk.gloss || undefined) : undefined}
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
  );

  // Wrap with dictionary tooltip if enabled
  if (showDictionary) {
    return (
      <DictionaryTooltip chunk={chunk} mode={dictionaryMode}>
        {content}
      </DictionaryTooltip>
    );
  }

  return content;
}

// Simpler inline display for single line text
interface InlineChunkDisplayProps {
  chunks: JapaneseChunk[];
  showRomaji?: boolean;
  className?: string;
}

export function InlineChunkDisplay({
  chunks,
  showRomaji: showRomajiProp,
  className,
}: InlineChunkDisplayProps) {
  const displaySettings = useAppStore((state) => state.displaySettings);
  const showRomaji = showRomajiProp ?? displaySettings.showRomaji;

  const jpText = chunks.map((c) => c.jp).join('');
  const romajiText = chunks
    .filter((c) => c.pos !== 'punct')
    .map((c) => c.romaji)
    .join(' ');

  return (
    <span className={cn('inline-flex flex-col', className)}>
      <span className="font-japanese">{jpText}</span>
      {showRomaji && (
        <span className="text-sm text-muted-foreground font-mono">
          {romajiText}
        </span>
      )}
    </span>
  );
}

// Display just the full sentence romaji
interface RomajiDisplayProps {
  chunks: JapaneseChunk[];
  className?: string;
}

export function RomajiDisplay({ chunks, className }: RomajiDisplayProps) {
  const romajiText = chunks
    .map((c) => (c.pos === 'punct' ? '' : c.romaji))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  return (
    <span className={cn('text-muted-foreground font-mono', className)}>
      {romajiText}
    </span>
  );
}

export default ChunkDisplay;
