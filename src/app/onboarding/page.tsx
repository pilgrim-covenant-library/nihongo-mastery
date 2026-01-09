'use client';

/**
 * Onboarding Page - New user setup
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { JLPTLevel } from '@/types/content';
import { UserPreferences } from '@/types/user';
import { ArrowRight, ArrowLeft, Languages, BookOpen, Clock, Target, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const steps = [
  { id: 'welcome', title: 'Welcome', icon: BookOpen },
  { id: 'level', title: 'Target Level', icon: Target },
  { id: 'preferences', title: 'Preferences', icon: Languages },
  { id: 'schedule', title: 'Schedule', icon: Clock },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, updatePreferences, completeOnboarding } = useAuthStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preferences, setPreferences] = useState<Partial<UserPreferences>>({
    targetLevel: 'N5',
    dailyGoalMinutes: 30,
    showGreekLens: true,
    defaultRegister: 'polite',
    showRomaji: true,
    showFurigana: true,
    showEnglish: true,
    enableAudio: true,
    ttsRate: 1.0,
    reviewSessionLength: 20,
    practiceMix: {
      reading: 30,
      grammar: 30,
      listening: 20,
      production: 20,
    },
  });

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding - prevent double-submit
      if (isSubmitting) return;
      setIsSubmitting(true);

      try {
        await updatePreferences(preferences as UserPreferences);
        await completeOnboarding();
        toast.success('Setup complete! Let\'s start learning.');
        router.push('/dashboard');
      } catch (err) {
        toast.error('Failed to save preferences. Please try again.');
        setIsSubmitting(false);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updatePref = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/30 p-4">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={cn(
                  'flex items-center gap-1 text-sm',
                  index <= currentStep ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                <step.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{step.title}</span>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {(() => {
                const StepIcon = steps[currentStep].icon;
                return <StepIcon className="h-6 w-6" />;
              })()}
              {steps[currentStep].title}
            </CardTitle>
            <CardDescription>
              {currentStep === 0 && "Let's set up your learning experience"}
              {currentStep === 1 && "Choose your target JLPT level"}
              {currentStep === 2 && "Customize your display preferences"}
              {currentStep === 3 && "Set your study schedule"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 0: Welcome */}
            {currentStep === 0 && (
              <div className="space-y-4">
                <div className="text-center py-6">
                  <div className="text-6xl mb-4">🇯🇵</div>
                  <h2 className="text-2xl font-bold mb-2">
                    Welcome, {profile?.displayName || 'Learner'}!
                  </h2>
                  <p className="text-muted-foreground">
                    Let's customize your Japanese learning experience.
                    This will only take a moment.
                  </p>
                </div>
                <div className="bg-muted p-4 rounded-lg space-y-2">
                  <p className="font-medium">What you'll learn:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Complete JLPT curriculum (N5 → N1)</li>
                    <li>• Smart spaced repetition for memory</li>
                    <li>• Per-word romaji for pronunciation</li>
                    <li>• Koine Greek grammar insights</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Step 1: Target Level */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>What JLPT level are you targeting?</Label>
                  <Select
                    value={preferences.targetLevel}
                    onValueChange={(value) => updatePref('targetLevel', value as JLPTLevel)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="N5">N5 - Beginner (Start here if new)</SelectItem>
                      <SelectItem value="N4">N4 - Elementary</SelectItem>
                      <SelectItem value="N3">N3 - Intermediate</SelectItem>
                      <SelectItem value="N2">N2 - Upper Intermediate</SelectItem>
                      <SelectItem value="N1">N1 - Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    {preferences.targetLevel === 'N5' && 'N5: ~800 vocabulary, ~100 kanji, basic grammar. Perfect for beginners.'}
                    {preferences.targetLevel === 'N4' && 'N4: ~1,500 vocabulary, ~300 kanji. Basic daily conversations.'}
                    {preferences.targetLevel === 'N3' && 'N3: ~3,750 vocabulary, ~650 kanji. Everyday conversations.'}
                    {preferences.targetLevel === 'N2' && 'N2: ~6,000 vocabulary, ~1,000 kanji. News and business.'}
                    {preferences.targetLevel === 'N1' && 'N1: ~10,000 vocabulary, ~2,000 kanji. Near-native proficiency.'}
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Display Preferences */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Koine Greek Lens</Label>
                    <p className="text-sm text-muted-foreground">
                      Show Greek grammar mappings
                    </p>
                  </div>
                  <Switch
                    checked={preferences.showGreekLens}
                    onCheckedChange={(checked) => updatePref('showGreekLens', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Show Romaji</Label>
                    <p className="text-sm text-muted-foreground">
                      Display romaji below Japanese
                    </p>
                  </div>
                  <Switch
                    checked={preferences.showRomaji}
                    onCheckedChange={(checked) => updatePref('showRomaji', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Show Furigana</Label>
                    <p className="text-sm text-muted-foreground">
                      Display readings above kanji
                    </p>
                  </div>
                  <Switch
                    checked={preferences.showFurigana}
                    onCheckedChange={(checked) => updatePref('showFurigana', checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Default Speech Style</Label>
                  <Select
                    value={preferences.defaultRegister}
                    onValueChange={(value) => updatePref('defaultRegister', value as 'polite' | 'plain')}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="polite">Polite (です/ます) - Recommended</SelectItem>
                      <SelectItem value="plain">Plain (casual)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 3: Schedule */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Daily Study Goal (minutes)</Label>
                  <Select
                    value={String(preferences.dailyGoalMinutes)}
                    onValueChange={(value) => updatePref('dailyGoalMinutes', parseInt(value))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                      <SelectItem value="90">90 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Review Session Length (cards)</Label>
                  <Select
                    value={String(preferences.reviewSessionLength)}
                    onValueChange={(value) => updatePref('reviewSessionLength', parseInt(value))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10 cards (quick)</SelectItem>
                      <SelectItem value="20">20 cards (standard)</SelectItem>
                      <SelectItem value="30">30 cards</SelectItem>
                      <SelectItem value="50">50 cards (intensive)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Audio (TTS)</Label>
                    <p className="text-sm text-muted-foreground">
                      Play Japanese pronunciation
                    </p>
                  </div>
                  <Switch
                    checked={preferences.enableAudio}
                    onCheckedChange={(checked) => updatePref('enableAudio', checked)}
                  />
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    You're all set! You can always change these settings later.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0 || isSubmitting}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Button onClick={handleNext} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    {currentStep === steps.length - 1 ? "Let's Go!" : 'Next'}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
