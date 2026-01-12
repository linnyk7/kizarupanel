import { KizaruLogo } from '@/components/kizaru-logo';
import { KizaruPanel } from '@/components/kizaru-panel';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-start bg-background selection:bg-primary/20 selection:text-primary-foreground">
      <main className="flex w-full max-w-lg flex-col p-4 pt-8 md:pt-12">
        <KizaruLogo />

        <div className="mt-6 text-center">
          <h1 className="font-headline text-6xl font-normal tracking-wider text-foreground sm:text-7xl">
            Kizaru Panel
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground sm:text-base">
            Este painel foi desenvolvido para deixar sua mira mais leve, precisa
            e consistente, facilitando capas.
          </p>
        </div>

        <KizaruPanel />
      </main>
      <footer className="py-8 px-4 text-center text-xs text-muted-foreground/50">
        <p>&copy; {new Date().getFullYear()} Kizaru Panel. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
