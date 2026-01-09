'use client';

/**
 * Settings Page - User preferences and account management
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useAppStore } from '@/lib/stores/app-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Settings,
  User,
  Languages,
  Volume2,
  Eye,
  Clock,
  LogOut,
  Moon,
  Sun,
  Laptop,
  BookOpen,
} from 'lucide-react';
import { useTheme } from 'next-themes';

export default function SettingsPage() {
  const router = useRouter();
  const { user, profile, isLoading, logout, updatePreferences } = useAuthStore();
  const {
    displaySettings,
    toggleRomaji,
    toggleFurigana,
    toggleEnglish,
    toggleGreekLens,
    setRegisterTrack,
  } = useAppStore();
  const { showRomaji, showFurigana, showEnglish, showGreekLens, registerTrack } = displaySettings;
  const { theme, setTheme } = useTheme();

  const [isSaving, setIsSaving] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/');
    }
  }, [user, isLoading, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handleSavePreferences = async () => {
    if (!profile) return;

    setIsSaving(true);
    try {
      await updatePreferences({
        ...profile.preferences,
        showRomaji,
        showFurigana,
        showEnglish,
        showGreekLens,
        defaultRegister: registerTrack,
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse">Loading...</div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Settings className="h-8 w-8" />
            Settings
          </h1>
          <p className="text-muted-foreground">
            Customize your learning experience
          </p>
        </div>

        {/* Account Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Account
            </CardTitle>
            <CardDescription>Your profile and account settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                {profile?.photoURL ? (
                  <img
                    src={profile.photoURL}
                    alt={profile.displayName}
                    className="w-12 h-12 rounded-full"
                  />
                ) : (
                  <span className="text-xl font-semibold">
                    {profile?.displayName?.charAt(0) || 'U'}
                  </span>
                )}
              </div>
              <div>
                <p className="font-medium">{profile?.displayName}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
              <Badge variant="secondary" className="ml-auto">
                {profile?.preferences.targetLevel}
              </Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Current Streak</p>
                <p className="text-sm text-muted-foreground">Keep it going!</p>
              </div>
              <Badge variant="outline" className="text-lg px-3 py-1">
                🔥 {profile?.currentStreak || 0} days
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Display Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Display Settings
            </CardTitle>
            <CardDescription>Control what's shown while studying</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show Romaji</Label>
                <p className="text-sm text-muted-foreground">
                  Display romaji below Japanese text
                </p>
              </div>
              <Switch checked={showRomaji} onCheckedChange={toggleRomaji} />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show Furigana</Label>
                <p className="text-sm text-muted-foreground">
                  Display readings above kanji
                </p>
              </div>
              <Switch checked={showFurigana} onCheckedChange={toggleFurigana} />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show English</Label>
                <p className="text-sm text-muted-foreground">
                  Display English translations
                </p>
              </div>
              <Switch checked={showEnglish} onCheckedChange={toggleEnglish} />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <Languages className="h-4 w-4" />
                  Koine Greek Lens
                </Label>
                <p className="text-sm text-muted-foreground">
                  Show Greek grammar mappings
                </p>
              </div>
              <Switch checked={showGreekLens} onCheckedChange={toggleGreekLens} />
            </div>

            <div className="space-y-2">
              <Label>Default Speech Style</Label>
              <Select value={registerTrack} onValueChange={(v) => setRegisterTrack(v as any)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="polite">Polite (です/ます)</SelectItem>
                  <SelectItem value="plain">Plain (casual)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                Which speech style to show by default
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              Appearance
            </CardTitle>
            <CardDescription>Choose your preferred theme</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                className="flex-col h-auto py-4"
                onClick={() => setTheme('light')}
              >
                <Sun className="h-5 w-5 mb-1" />
                Light
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                className="flex-col h-auto py-4"
                onClick={() => setTheme('dark')}
              >
                <Moon className="h-5 w-5 mb-1" />
                Dark
              </Button>
              <Button
                variant={theme === 'system' ? 'default' : 'outline'}
                className="flex-col h-auto py-4"
                onClick={() => setTheme('system')}
              >
                <Laptop className="h-5 w-5 mb-1" />
                System
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Study Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Study Settings
            </CardTitle>
            <CardDescription>Configure your learning parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Daily Study Goal</Label>
              <Select
                value={String(profile?.preferences.dailyGoalMinutes || 30)}
                onValueChange={(v) => {
                  if (profile) {
                    updatePreferences({
                      ...profile.preferences,
                      dailyGoalMinutes: parseInt(v),
                    });
                  }
                }}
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
              <Label>Review Session Length</Label>
              <Select
                value={String(profile?.preferences.reviewSessionLength || 20)}
                onValueChange={(v) => {
                  if (profile) {
                    updatePreferences({
                      ...profile.preferences,
                      reviewSessionLength: parseInt(v),
                    });
                  }
                }}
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

            <div className="space-y-2">
              <Label>Target JLPT Level</Label>
              <Select
                value={profile?.preferences.targetLevel || 'N5'}
                onValueChange={(v) => {
                  if (profile) {
                    updatePreferences({
                      ...profile.preferences,
                      targetLevel: v as any,
                    });
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="N5">N5 - Beginner</SelectItem>
                  <SelectItem value="N4">N4 - Elementary</SelectItem>
                  <SelectItem value="N3">N3 - Intermediate</SelectItem>
                  <SelectItem value="N2">N2 - Upper Intermediate</SelectItem>
                  <SelectItem value="N1">N1 - Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Audio Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Volume2 className="h-5 w-5" />
              Audio Settings
            </CardTitle>
            <CardDescription>Configure text-to-speech and audio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Audio</Label>
                <p className="text-sm text-muted-foreground">
                  Play Japanese pronunciation
                </p>
              </div>
              <Switch
                checked={profile?.preferences.enableAudio ?? true}
                onCheckedChange={(checked) => {
                  if (profile) {
                    updatePreferences({
                      ...profile.preferences,
                      enableAudio: checked,
                    });
                  }
                }}
              />
            </div>

            <div className="space-y-2">
              <Label>TTS Speed</Label>
              <Select
                value={String(profile?.preferences.ttsRate || 1.0)}
                onValueChange={(v) => {
                  if (profile) {
                    updatePreferences({
                      ...profile.preferences,
                      ttsRate: parseFloat(v),
                    });
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.7">Slow (0.7x)</SelectItem>
                  <SelectItem value="0.85">Slightly Slow (0.85x)</SelectItem>
                  <SelectItem value="1.0">Normal (1.0x)</SelectItem>
                  <SelectItem value="1.15">Slightly Fast (1.15x)</SelectItem>
                  <SelectItem value="1.3">Fast (1.3x)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Sign Out */}
        <Card className="border-destructive/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Sign Out</p>
                <p className="text-sm text-muted-foreground">
                  Sign out of your account on this device
                </p>
              </div>
              <Button variant="destructive" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
