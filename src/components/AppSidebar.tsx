'use client';

import {
  BookText,
  Code2,
  Cuboid,
  FunctionSquare,
  Repeat,
  Variable,
  Waypoints,
  List,
  GitBranchPlus,
  ShieldAlert,
  Copy,
} from 'lucide-react';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
} from './ui/sidebar';
import { topics, Topic } from '@/lib/topics';

interface AppSidebarProps {
  activeTopic: Topic;
  setActiveTopic: (topic: Topic) => void;
}

const icons: { [key: string]: React.ElementType } = {
  Introduction: BookText,
  'Variables & Data Types': Variable,
  Conditionals: Waypoints,
  Loops: Repeat,
  Arrays: List,
  Methods: FunctionSquare,
  OOP: Cuboid,
  Inheritance: GitBranchPlus,
  Polymorphism: Copy,
  'Exception Handling': ShieldAlert,
};


export function AppSidebar({ activeTopic, setActiveTopic }: AppSidebarProps) {
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Code2 className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">Java Tutorials</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarGroup>
            <SidebarGroupLabel>Topics</SidebarGroupLabel>
            {topics.map((topic) => {
              const Icon = icons[topic.title] || BookText;
              return (
                <SidebarMenuItem key={topic.title}>
                  <SidebarMenuButton
                    onClick={() => setActiveTopic(topic)}
                    isActive={activeTopic.title === topic.title}
                    tooltip={topic.title}
                  >
                    <Icon />
                    <span>{topic.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
