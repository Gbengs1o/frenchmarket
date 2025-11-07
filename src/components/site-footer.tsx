import { FrenchMarketLogo } from './icons/french-market-logo';

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-center gap-4">
            <FrenchMarketLogo className="h-12" />
            <p className="text-center text-sm leading-loose text-muted-foreground">
              Built by your friendly neighborhood AI.
            </p>
             <p className="text-center text-xs text-muted-foreground/50">
              © {new Date().getFullYear()} Marché Nigérian-Français. All Rights Reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
