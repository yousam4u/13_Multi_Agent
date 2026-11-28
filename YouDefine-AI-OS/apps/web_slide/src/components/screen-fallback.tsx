export function ScreenFallback({ label }: { label: string }) {
  return (
    <div className="grid min-h-dvh place-items-center px-6">
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
