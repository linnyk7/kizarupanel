import { KizaruLogo } from '@/components/kizaru-logo';
import { KizaruPanel } from '@/components/kizaru-panel';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-start bg-background selection:bg-primary/20 selection:text-primary-foreground">
      <main className="flex w-full max-w-5xl flex-col p-4 pt-8 md:pt-12">
        <KizaruLogo />

        <div className="mt-6 flex w-full flex-col items-center justify-center gap-8 md:flex-row md:items-start md:justify-between">
          <div className="text-center md:text-left">
            <h1 className="font-heading text-6xl font-bold tracking-wider text-foreground sm:text-7xl">
              Kizaru Panel
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground sm:text-base">
              Este painel foi desenvolvido para deixar sua mira mais leve, precisa
              e consistente, facilitando capas.
            </p>
          </div>

          <div className="w-full max-w-md shrink-0">
            <KizaruPanel />
          </div>
        </div>
      </main>
      <footer className="py-8 px-4 text-center text-xs text-muted-foreground/50">
        <p>&copy; {new Date().getFullYear()} Kizaru Panel. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
