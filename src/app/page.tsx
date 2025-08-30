'use client';

import { useState } from 'react';
import { AppSidebar } from '@/components/AppSidebar';
import { CompilerPlayground } from '@/components/CompilerPlayground';
import { AppHeader } from '@/components/AppHeader';
import { TutorialView } from '@/components/TutorialView';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { topics, Topic } from '@/lib/topics';

export default function Home() {
  const [activeTopic, setActiveTopic] = useState<Topic>(topics[0]);

  return (
    <SidebarProvider>
      <Sidebar>
        <AppSidebar activeTopic={activeTopic} setActiveTopic={setActiveTopic} />
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="mx-auto grid max-w-6xl gap-8">
            <TutorialView topic={activeTopic} />
            <CompilerPlayground />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
