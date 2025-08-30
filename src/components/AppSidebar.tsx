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
  CheckCircle2,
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
import { cn } from '@/lib/utils';

interface AppSidebarProps {
  activeTopic: Topic;
  setActiveTopic: (topic: Topic) => void;
  completedTopics: string[];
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


export function AppSidebar({ activeTopic, setActiveTopic, completedTopics }: AppSidebarProps) {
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
              const isCompleted = completedTopics.includes(topic.title);
              return (
                <SidebarMenuItem key={topic.title}>
                  <SidebarMenuButton
                    onClick={() => setActiveTopic(topic)}
                    isActive={activeTopic.title === topic.title}
                    tooltip={topic.title}
                    className="flex justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Icon />
                      <span>{topic.title}</span>
                    </div>
                    {isCompleted && <CheckCircle2 className="h-5 w-5 text-green-500" />}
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
