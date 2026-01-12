export function KizaruLogo() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full">
        <div className="absolute inset-0 animate-pulse rounded-full bg-primary/20 blur-2xl"></div>
        <div
          className="relative flex h-28 w-28 items-center justify-center rounded-full border border-primary/30 bg-background"
          style={{
            boxShadow:
              '0 0 20px 0px hsl(var(--primary) / 0.5), inset 0 0 10px 0px hsl(var(--primary) / 0.5)',
          }}
        >
          <span className="font-headline text-3xl font-bold tracking-widest text-primary-foreground shadow-sm shadow-primary/50">
            KIZARU
          </span>
        </div>
      </div>
    </div>
  );
}
