import type { ReactNode } from "react";
import { Header } from "@/layout/Header";
import { Sidebar } from "@/layout/Sidebar";
import { cn } from "@/lib/utils";

type AppShellProps = {
  activePath: string;
  children: ReactNode;
  onNavigate?: (path: string) => void;
};

export function AppShell({ activePath, children, onNavigate }: AppShellProps) {
  const isWorkspacePage = activePath === "whatsapp-inbox";

  return (
    <div className="h-screen overflow-hidden bg-background text-foreground">
      <div className="flex h-screen">
        <Sidebar activePath={activePath} onNavigate={onNavigate} />
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Header />
          <main
            className={cn(
              "min-h-0 flex-1 px-4 py-4 sm:px-5 lg:px-6",
              isWorkspacePage ? "overflow-hidden" : "subtle-scrollbar overflow-y-auto pb-10",
            )}
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
