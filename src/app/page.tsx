import { AppSidebar } from '@/components/AppSidebar';
import { CompilerPlayground } from '@/components/CompilerPlayground';
import { AppHeader } from '@/components/AppHeader';
import { TutorialView } from '@/components/TutorialView';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <Sidebar>
        <AppSidebar />
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="mx-auto grid max-w-6xl gap-8">
            <TutorialView />
            <CompilerPlayground />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
