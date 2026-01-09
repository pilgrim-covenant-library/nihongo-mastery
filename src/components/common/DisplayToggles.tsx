'use client';

/**
 * DisplayToggles - Toggle buttons for display settings
 *
 * Controls:
 * - Show/hide romaji
 * - Show/hide furigana
 * - Show/hide English
 * - Greek lens on/off
 * - Polite/plain register track
 */

import { useAppStore } from '@/lib/stores/app-store';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Languages, Type, Eye, EyeOff, BookOpen } from 'lucide-react';

interface DisplayTogglesProps {
  /** Compact mode (fewer controls) */
  compact?: boolean;
  /** Additional class names */
  className?: string;
}

export function DisplayToggles({ compact = false, className }: DisplayTogglesProps) {
  const {
    displaySettings,
    toggleRomaji,
    toggleFurigana,
    toggleEnglish,
    toggleGreekLens,
    setRegisterTrack,
  } = useAppStore();

  if (compact) {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <Button
          variant={displaySettings.showRomaji ? 'default' : 'outline'}
          size="sm"
          onClick={toggleRomaji}
          title="Toggle romaji"
        >
          <Type className="h-4 w-4" />
        </Button>
        <Button
          variant={displaySettings.showFurigana ? 'default' : 'outline'}
          size="sm"
          onClick={toggleFurigana}
          title="Toggle furigana"
        >
          ふり
        </Button>
        <Button
          variant={displaySettings.showEnglish ? 'default' : 'outline'}
          size="sm"
          onClick={toggleEnglish}
          title="Toggle English"
        >
          EN
        </Button>
        <Button
          variant={displaySettings.showGreekLens ? 'default' : 'outline'}
          size="sm"
          onClick={toggleGreekLens}
          title="Toggle Greek Lens"
        >
          <Languages className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Romaji toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Type className="h-4 w-4 text-muted-foreground" />
          <Label htmlFor="romaji-toggle" className="cursor-pointer">
            Show Romaji
          </Label>
        </div>
        <Switch
          id="romaji-toggle"
          checked={displaySettings.showRomaji}
          onCheckedChange={toggleRomaji}
        />
      </div>

      {/* Furigana toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground font-japanese">ふり</span>
          <Label htmlFor="furigana-toggle" className="cursor-pointer">
            Show Furigana
          </Label>
        </div>
        <Switch
          id="furigana-toggle"
          checked={displaySettings.showFurigana}
          onCheckedChange={toggleFurigana}
        />
      </div>

      {/* English toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-muted-foreground" />
          <Label htmlFor="english-toggle" className="cursor-pointer">
            Show English
          </Label>
        </div>
        <Switch
          id="english-toggle"
          checked={displaySettings.showEnglish}
          onCheckedChange={toggleEnglish}
        />
      </div>

      {/* Greek Lens toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Languages className="h-4 w-4 text-muted-foreground" />
          <Label htmlFor="greek-toggle" className="cursor-pointer">
            Koine Greek Lens
          </Label>
        </div>
        <Switch
          id="greek-toggle"
          checked={displaySettings.showGreekLens}
          onCheckedChange={toggleGreekLens}
        />
      </div>

      {/* Register track selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <Label>Register Track</Label>
        </div>
        <Select
          value={displaySettings.registerTrack}
          onValueChange={(value: 'polite' | 'plain') => setRegisterTrack(value)}
        >
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="polite">Polite</SelectItem>
            <SelectItem value="plain">Plain</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

// Quick toggle bar for lesson view
export function QuickDisplayBar({ className }: { className?: string }) {
  const {
    displaySettings,
    toggleRomaji,
    toggleEnglish,
    toggleGreekLens,
  } = useAppStore();

  return (
    <div className={cn('flex items-center gap-1 p-1 bg-muted rounded-lg', className)}>
      <Button
        variant={displaySettings.showRomaji ? 'secondary' : 'ghost'}
        size="sm"
        onClick={toggleRomaji}
        className="text-xs h-7 px-2"
      >
        Romaji {displaySettings.showRomaji ? '✓' : ''}
      </Button>
      <Button
        variant={displaySettings.showEnglish ? 'secondary' : 'ghost'}
        size="sm"
        onClick={toggleEnglish}
        className="text-xs h-7 px-2"
      >
        English {displaySettings.showEnglish ? '✓' : ''}
      </Button>
      <Button
        variant={displaySettings.showGreekLens ? 'secondary' : 'ghost'}
        size="sm"
        onClick={toggleGreekLens}
        className="text-xs h-7 px-2"
      >
        <Languages className="h-3 w-3 mr-1" />
        Greek {displaySettings.showGreekLens ? '✓' : ''}
      </Button>
    </div>
  );
}

export default DisplayToggles;
