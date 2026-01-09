'use client';

/**
 * SentenceCard - Displays a complete Japanese sentence with all features
 *
 * Includes:
 * - ChunkDisplay with romaji
 * - Audio playback button (TTS) with speed control
 * - Loop/repeat functionality
 * - Per-word playback (click on words)
 * - English translation (toggleable)
 * - Notes/context
 * - Register indicator (polite/plain)
 */

import { useState, useCallback } from 'react';
import { JapaneseSentence } from '@/types/content';
import { ChunkDisplay } from './ChunkDisplay';
import { useAppStore } from '@/lib/stores/app-store';
import { useTTS } from '@/lib/tts';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Volume2, VolumeX, Info, Repeat, ChevronDown } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Speed options for TTS
const SPEED_OPTIONS = [
  { value: 0.5, label: '0.5x (Slow)' },
  { value: 0.75, label: '0.75x' },
  { value: 1.0, label: '1x (Normal)' },
  { value: 1.25, label: '1.25x (Fast)' },
] as const;

interface SentenceCardProps {
  sentence: JapaneseSentence;
  /** Show English translation */
  showEnglish?: boolean;
  /** Show notes */
  showNotes?: boolean;
  /** Card variant */
  variant?: 'default' | 'compact' | 'minimal';
  /** Size of Japanese text */
  size?: 'sm' | 'md' | 'lg';
  /** Show enhanced audio controls */
  showAudioControls?: boolean;
  /** Allow clicking on words to hear them */
  enableWordPlayback?: boolean;
  /** Additional class names */
  className?: string;
}

export function SentenceCard({
  sentence,
  showEnglish: showEnglishProp,
  showNotes = true,
  variant = 'default',
  size = 'md',
  showAudioControls = true,
  enableWordPlayback = false,
  className,
}: SentenceCardProps) {
  const displaySettings = useAppStore((state) => state.displaySettings);
  const { speak, stop, isSpeaking, isAvailable, rate, setRate } = useTTS();
  const [isLooping, setIsLooping] = useState(false);
  const [loopCount, setLoopCount] = useState(0);

  const showEnglish = showEnglishProp ?? displaySettings.showEnglish;

  const handlePlayAudio = useCallback(() => {
    if (isSpeaking) {
      stop();
      setIsLooping(false);
      setLoopCount(0);
    } else {
      const text = sentence.chunks.map((c) => c.jp).join('');
      speak(text);
      if (isLooping) {
        setLoopCount((prev) => prev + 1);
      }
    }
  }, [isSpeaking, stop, speak, sentence.chunks, isLooping]);

  // Play a single word/chunk
  const handleWordClick = useCallback((word: string) => {
    if (!enableWordPlayback) return;
    speak(word);
  }, [enableWordPlayback, speak]);

  // Toggle loop mode
  const toggleLoop = useCallback(() => {
    setIsLooping((prev) => !prev);
    setLoopCount(0);
  }, []);

  // Handle speed change
  const handleSpeedChange = useCallback((newSpeed: number) => {
    setRate(newSpeed);
  }, [setRate]);

  // Register badge color
  const registerColor = {
    polite: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    plain: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    formal: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    casual: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  };

  if (variant === 'minimal') {
    return (
      <div className={cn('space-y-1', className)}>
        <ChunkDisplay chunks={sentence.chunks} size={size} />
        {showEnglish && (
          <p className="text-muted-foreground text-sm">{sentence.english}</p>
        )}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={cn('flex items-start gap-2 p-2', className)}>
        <Button
          variant="ghost"
          size="icon"
          onClick={handlePlayAudio}
          disabled={!isAvailable}
          className="shrink-0"
        >
          {isSpeaking ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </Button>
        <div className="flex-1 min-w-0">
          <ChunkDisplay chunks={sentence.chunks} size="sm" compact />
          {showEnglish && (
            <p className="text-muted-foreground text-sm mt-1 truncate">
              {sentence.english}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Current speed label
  const currentSpeedLabel = SPEED_OPTIONS.find((s) => s.value === rate)?.label || `${rate}x`;

  // Default variant
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardContent className="p-4 space-y-3">
        {/* Header with audio controls and register */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Play/Stop button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handlePlayAudio}
              disabled={!isAvailable}
              className="gap-1"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  Stop
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  Play
                </>
              )}
            </Button>

            {/* Enhanced audio controls */}
            {showAudioControls && isAvailable && (
              <>
                {/* Loop button */}
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant={isLooping ? 'default' : 'outline'}
                        size="sm"
                        onClick={toggleLoop}
                        className={cn('gap-1', isLooping && 'bg-primary text-primary-foreground')}
                      >
                        <Repeat className="h-4 w-4" />
                        {isLooping && loopCount > 0 && (
                          <span className="text-xs">{loopCount}</span>
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {isLooping ? 'Disable loop' : 'Enable loop playback'}
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                {/* Speed selector */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-1">
                      {currentSpeedLabel.split(' ')[0]}
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    {SPEED_OPTIONS.map((option) => (
                      <DropdownMenuItem
                        key={option.value}
                        onClick={() => handleSpeedChange(option.value)}
                        className={cn(rate === option.value && 'bg-accent')}
                      >
                        {option.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}

            {!isAvailable && (
              <span className="text-xs text-muted-foreground">
                (Audio unavailable)
              </span>
            )}
          </div>
          {sentence.register && (
            <Badge
              variant="secondary"
              className={cn('text-xs', registerColor[sentence.register])}
            >
              {sentence.register}
            </Badge>
          )}
        </div>

        {/* Japanese with romaji - with optional word click */}
        <div className="py-2">
          {enableWordPlayback ? (
            <div className="flex flex-wrap gap-1">
              {sentence.chunks.map((chunk, index) => (
                <TooltipProvider key={index}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => handleWordClick(chunk.jp)}
                        className="hover:bg-accent/50 rounded px-1 py-0.5 transition-colors cursor-pointer"
                      >
                        <span className={cn(
                          'font-japanese',
                          size === 'sm' && 'text-lg',
                          size === 'md' && 'text-xl',
                          size === 'lg' && 'text-2xl'
                        )}>
                          {chunk.jp}
                        </span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-mono">{chunk.romaji}</p>
                      {chunk.gloss && <p className="text-muted-foreground">{chunk.gloss}</p>}
                      <p className="text-xs text-blue-500">Click to hear</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
            </div>
          ) : (
            <ChunkDisplay chunks={sentence.chunks} size={size} />
          )}
        </div>

        {/* English translation */}
        {showEnglish && (
          <p className="text-muted-foreground border-t pt-3">
            {sentence.english}
          </p>
        )}

        {/* Notes */}
        {showNotes && sentence.notes && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-start gap-2 text-sm text-muted-foreground bg-muted/50 p-2 rounded">
                  <Info className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{sentence.notes}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">{sentence.notes}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </CardContent>
    </Card>
  );
}

// List of sentences
interface SentenceListProps {
  sentences: JapaneseSentence[];
  showEnglish?: boolean;
  variant?: 'default' | 'compact' | 'minimal';
  className?: string;
}

export function SentenceList({
  sentences,
  showEnglish,
  variant = 'compact',
  className,
}: SentenceListProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {sentences.map((sentence) => (
        <SentenceCard
          key={sentence.id}
          sentence={sentence}
          showEnglish={showEnglish}
          variant={variant}
        />
      ))}
    </div>
  );
}

export default SentenceCard;
