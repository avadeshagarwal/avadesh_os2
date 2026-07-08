"use client";

import { useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useSettings } from "@/lib/hooks/useSettings";
import { exportAllData, importAllData, clearAllData } from "@/lib/storage";
import { Sun, Moon, Laptop, Download, Upload, Trash2, User, Palette, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeMode } from "@/lib/types";

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Laptop },
];

const ACCENT_OPTIONS: { value: "amber" | "signal" | "success"; label: string; swatch: string }[] = [
  { value: "amber", label: "Ledger Gold", swatch: "bg-accent" },
  { value: "signal", label: "Signal Blue", swatch: "bg-signal" },
  { value: "success", label: "Verified Green", swatch: "bg-success" },
];

export default function SettingsPage() {
  const { settings, updateSettings, hydrated } = useSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleExport = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `avadesh-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importAllData(String(reader.result));
      setImportMessage(ok ? "Import successful. Refresh the page to see your data." : "Import failed — file wasn't valid.");
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearAllData();
    window.location.reload();
  };

  return (
    <div className="space-y-8">
      <SectionHeader eyebrow="Workspace" title="Settings" description="Manage your profile, appearance, and local data." />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><User className="h-4 w-4 text-accent" /> Profile</CardTitle>
          <CardDescription>How your name appears across the app.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="settings-name">Name</Label>
            <Input
              id="settings-name"
              value={hydrated ? settings.name : ""}
              onChange={(e) => updateSettings({ name: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="settings-role">Role</Label>
            <Input
              id="settings-role"
              value={hydrated ? settings.role : ""}
              onChange={(e) => updateSettings({ role: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette className="h-4 w-4 text-accent" /> Appearance</CardTitle>
          <CardDescription>Theme and accent color for your workspace.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <Label className="mb-2 block">Theme</Label>
            <div className="grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateSettings({ theme: opt.value })}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-xs transition-colors",
                    settings.theme === opt.value ? "border-accent bg-accent/10 text-accent" : "border-border text-muted-foreground hover:bg-muted"
                  )}
                >
                  <opt.icon className="h-4 w-4" />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <Label className="mb-2 block">Accent color</Label>
            <div className="grid grid-cols-3 gap-2">
              {ACCENT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateSettings({ accent: opt.value })}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-xs transition-colors",
                    settings.accent === opt.value ? "border-accent text-foreground" : "border-border text-muted-foreground hover:bg-muted"
                  )}
                >
                  <span className={cn("h-4 w-4 rounded-full", opt.swatch)} />
                  {opt.label}
                  {settings.accent === opt.value && <CheckCircle2 className="h-3 w-3 text-accent" />}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Accent selection is saved locally — full theming hook is ready for v2.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Download className="h-4 w-4 text-accent" /> Data</CardTitle>
         <CardDescription>Everything lives in your browser&apos;s local storage. Export a backup or move it to another device.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2.5">
            <Button variant="secondary" onClick={handleExport}>
              <Download className="h-4 w-4" /> Export data
            </Button>
            <Button variant="secondary" onClick={handleImportClick}>
              <Upload className="h-4 w-4" /> Import data
            </Button>
            <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
            <Button
              variant={confirmClear ? "destructive" : "outline"}
              onClick={handleClear}
              onBlur={() => setConfirmClear(false)}
            >
              <Trash2 className="h-4 w-4" /> {confirmClear ? "Confirm clear all" : "Clear storage"}
            </Button>
          </div>
          {importMessage && <p className="text-xs text-muted-foreground">{importMessage}</p>}
          {confirmClear && (
            <p className="text-xs text-destructive">This permanently deletes every project, task, note, memory, idea, document, and conversation. Click again to confirm.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
