import { useState, useEffect } from 'react';

const STORAGE_KEY = 'school-project-config';

const DEFAULT_PROJECT = {
  title: '',
  budget: 0,
  deadline: '',
  members: []
};

const useProject = () => {
  const [project, setProject] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : DEFAULT_PROJECT;
    } catch (error) {
      console.error('Error loading project from localStorage:', error);
      return DEFAULT_PROJECT;
    }
  });

  // Save to localStorage whenever project changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (error) {
      console.error('Error saving project to localStorage:', error);
    }
  }, [project]);

  const updateTitle = (title) => {
    setProject(prev => ({ ...prev, title }));
  };

  const updateBudget = (budget) => {
    // Validate budget >= 0
    if (budget >= 0) {
      setProject(prev => ({ ...prev, budget }));
    }
  };

  const updateDeadline = (deadline) => {
    setProject(prev => ({ ...prev, deadline }));
  };

  const addMember = (member) => {
    // Avoid duplicate members
    if (member && !project.members.includes(member)) {
      setProject(prev => ({
        ...prev,
        members: [...prev.members, member]
      }));
    }
  };

  const removeMember = (member) => {
    setProject(prev => ({
      ...prev,
      members: prev.members.filter(m => m !== member)
    }));
  };

  return {
    project,
    updateTitle,
    updateBudget,
    updateDeadline,
    addMember,
    removeMember
  };
};

export default useProject;
