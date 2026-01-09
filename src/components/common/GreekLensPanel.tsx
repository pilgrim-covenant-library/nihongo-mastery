'use client';

/**
 * GreekLensPanel - Displays Koine Greek grammatical mappings
 *
 * Shows how Japanese grammar concepts map to Koine Greek equivalents.
 * Toggleable, defaults ON for Jonathan.
 */

import { GreekLensMapping } from '@/types/content';
import { useAppStore } from '@/lib/stores/app-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { BookOpen, ChevronDown, ChevronUp, Languages } from 'lucide-react';
import { useState } from 'react';

interface GreekLensPanelProps {
  mapping: GreekLensMapping;
  /** Title/label for this mapping */
  title?: string;
  /** Start collapsed */
  defaultCollapsed?: boolean;
  /** Additional class names */
  className?: string;
}

export function GreekLensPanel({
  mapping,
  title,
  defaultCollapsed = false,
  className,
}: GreekLensPanelProps) {
  const { displaySettings, toggleGreekLens } = useAppStore();
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  // Don't render if Greek lens is disabled globally
  if (!displaySettings.showGreekLens) {
    return null;
  }

  return (
    <Card className={cn('border-l-4 border-l-amber-500 bg-amber-50/50 dark:bg-amber-950/20', className)}>
      <CardHeader
        className="cursor-pointer py-3"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-amber-600" />
            <CardTitle className="text-base font-medium">
              {title || 'Koine Greek Lens'}
            </CardTitle>
            <Badge variant="outline" className="text-xs bg-amber-100 dark:bg-amber-900">
              {mapping.greekConcept}
            </Badge>
          </div>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            {isCollapsed ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>

      {!isCollapsed && (
        <CardContent className="pt-0 space-y-4">
          {/* Main explanation */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {mapping.explanation}
          </p>

          {/* Greek example if present */}
          {mapping.greekExample && (
            <div className="bg-white dark:bg-background p-3 rounded border">
              <p className="text-sm font-medium text-amber-700 dark:text-amber-300 mb-1">
                Greek Example:
              </p>
              <p className="font-greek text-lg">{mapping.greekExample}</p>
            </div>
          )}

          {/* Similarities */}
          {mapping.similarities && mapping.similarities.length > 0 && (
            <div>
              <p className="text-sm font-medium text-green-700 dark:text-green-400 mb-2 flex items-center gap-1">
                <span className="text-green-500">✓</span> Similarities
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {mapping.similarities.map((sim, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-500 shrink-0">•</span>
                    {sim}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Differences */}
          {mapping.differences && mapping.differences.length > 0 && (
            <div>
              <p className="text-sm font-medium text-orange-700 dark:text-orange-400 mb-2 flex items-center gap-1">
                <span className="text-orange-500">≠</span> Differences
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {mapping.differences.map((diff, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-orange-500 shrink-0">•</span>
                    {diff}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

// Mini version for inline use
interface GreekLensBadgeProps {
  concept: string;
  tooltip?: string;
  className?: string;
}

export function GreekLensBadge({ concept, tooltip, className }: GreekLensBadgeProps) {
  const { displaySettings } = useAppStore();

  if (!displaySettings.showGreekLens) {
    return null;
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        'text-xs bg-amber-100 dark:bg-amber-900 border-amber-300',
        className
      )}
      title={tooltip}
    >
      <Languages className="h-3 w-3 mr-1" />
      {concept}
    </Badge>
  );
}

// Toggle button for Greek lens
interface GreekLensToggleProps {
  className?: string;
}

export function GreekLensToggle({ className }: GreekLensToggleProps) {
  const { displaySettings, toggleGreekLens } = useAppStore();

  return (
    <Button
      variant={displaySettings.showGreekLens ? 'default' : 'outline'}
      size="sm"
      onClick={toggleGreekLens}
      className={cn('gap-1', className)}
    >
      <Languages className="h-4 w-4" />
      Greek Lens
      <span className="text-xs opacity-70">
        {displaySettings.showGreekLens ? 'ON' : 'OFF'}
      </span>
    </Button>
  );
}

export default GreekLensPanel;
