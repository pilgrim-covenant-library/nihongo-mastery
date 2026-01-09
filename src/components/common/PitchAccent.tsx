/**
 * PitchAccent Component - Visualizes Japanese pitch accent patterns
 *
 * Displays pitch accent using dots/lines above text:
 * - High pitch: raised dot (red/accent color)
 * - Low pitch: lowered dot (blue/muted color)
 * - Pitch drop: connecting line going down
 */

'use client';

import { cn } from '@/lib/utils';

interface PitchAccentProps {
  /** The Japanese text (in hiragana/katakana) to display */
  text: string;
  /**
   * Pitch pattern using L (low) and H (high)
   * e.g., "LHH" for たべる, "HLL" for something
   * Length should match the number of morae in text
   */
  pattern: string;
  /** Show the text underneath */
  showText?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Additional CSS classes */
  className?: string;
}

/**
 * Split Japanese text into morae (sound units)
 * Handles small kana (ゃゅょ etc.) as part of the previous mora
 */
function splitIntoMorae(text: string): string[] {
  const morae: string[] = [];
  const smallKana = 'ゃゅょャュョァィゥェォっッー';

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (nextChar && smallKana.includes(nextChar)) {
      // Combine with following small kana
      morae.push(char + nextChar);
      i++; // Skip the small kana
    } else {
      morae.push(char);
    }
  }

  return morae;
}

/**
 * Parse pitch pattern and text to generate visualization data
 */
function parsePitchData(text: string, pattern: string) {
  const morae = splitIntoMorae(text);
  const pitchLevels = pattern.toUpperCase().split('');

  // Ensure we have enough pitch data
  const data = morae.map((mora, index) => ({
    mora,
    isHigh: pitchLevels[index] === 'H',
    hasDrop: pitchLevels[index] === 'H' && pitchLevels[index + 1] === 'L',
  }));

  return data;
}

export function PitchAccent({
  text,
  pattern,
  showText = true,
  size = 'md',
  className
}: PitchAccentProps) {
  const pitchData = parsePitchData(text, pattern);

  const sizeClasses = {
    sm: {
      container: 'gap-0.5',
      dot: 'w-1.5 h-1.5',
      text: 'text-sm',
      height: 'h-6',
    },
    md: {
      container: 'gap-1',
      dot: 'w-2 h-2',
      text: 'text-base',
      height: 'h-8',
    },
    lg: {
      container: 'gap-1.5',
      dot: 'w-2.5 h-2.5',
      text: 'text-lg',
      height: 'h-10',
    },
  };

  const sizes = sizeClasses[size];

  return (
    <div className={cn('inline-flex flex-col items-center', className)}>
      {/* Pitch visualization line */}
      <div className={cn('flex items-end', sizes.container, sizes.height)}>
        {pitchData.map((data, index) => (
          <div
            key={index}
            className="flex flex-col items-center relative"
          >
            {/* Pitch dot */}
            <div
              className={cn(
                sizes.dot,
                'rounded-full transition-all',
                data.isHigh
                  ? 'bg-red-500 dark:bg-red-400 mb-auto'
                  : 'bg-blue-400 dark:bg-blue-500 mt-auto'
              )}
              style={{
                marginTop: data.isHigh ? '0' : 'auto',
                marginBottom: data.isHigh ? 'auto' : '0',
              }}
            />

            {/* Connecting line to next mora (if pitch drops) */}
            {data.hasDrop && index < pitchData.length - 1 && (
              <svg
                className="absolute -right-1 top-0 w-2 h-full pointer-events-none"
                style={{ zIndex: 1 }}
              >
                <line
                  x1="0"
                  y1="15%"
                  x2="100%"
                  y2="85%"
                  className="stroke-red-400 dark:stroke-red-500"
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Text underneath */}
      {showText && (
        <div className={cn('flex font-japanese', sizes.container)}>
          {pitchData.map((data, index) => (
            <span key={index} className={sizes.text}>
              {data.mora}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Simple inline pitch indicator (just shows pattern after text)
 */
export function PitchAccentInline({
  pattern,
  className
}: {
  pattern: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'text-xs text-muted-foreground font-mono ml-1',
        className
      )}
      title="Pitch accent pattern (H=high, L=low)"
    >
      [{pattern}]
    </span>
  );
}

/**
 * Compact pitch accent badge
 */
type PitchType = 'flat' | 'head-high' | 'mid-high' | 'all-high';

const pitchTypeColors: Record<PitchType, string> = {
  'flat': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  'head-high': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'mid-high': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'all-high': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
};

export function PitchAccentBadge({
  pattern,
  className
}: {
  pattern: string;
  className?: string;
}) {
  // Determine pitch type based on pattern
  const firstDrop = pattern.indexOf('HL');

  let type: PitchType = 'flat';
  if (firstDrop === 0) type = 'head-high';
  else if (firstDrop > 0) type = 'mid-high';
  else if (!pattern.includes('L')) type = 'all-high';

  return (
    <span
      className={cn(
        'inline-flex items-center px-1.5 py-0.5 rounded text-xs font-mono',
        pitchTypeColors[type],
        className
      )}
      title={`Pitch: ${pattern}`}
    >
      {pattern}
    </span>
  );
}
