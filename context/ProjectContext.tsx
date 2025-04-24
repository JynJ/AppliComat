// app/authenticated/context/ProjectContext.tsx
import React, { createContext, useState, ReactNode } from 'react';

interface ProjectData {
  profileType: string;
  [key: string]: any;
}

interface ProjectContextProps {
  projectData: ProjectData;
  setProjectData: (data: ProjectData) => void;
}

export const ProjectContext = createContext<ProjectContextProps | null>(null);

interface ProviderProps {
  children: ReactNode;
}

export function ProjectContextProvider({ children }: ProviderProps) {
  const [projectData, setProjectData] = useState<ProjectData>({
    profileType: '',
  });

  return (
    <ProjectContext.Provider value={{ projectData, setProjectData }}>
      {children}
    </ProjectContext.Provider>
  );
}
