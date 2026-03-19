import React from 'react';
import './App.css';

// Constants
import { EXPENSE_CATEGORIES } from './constants/categories';

// Hooks
import useProject from './hooks/useProject';
import useExpenses from './hooks/useExpenses';
import useTasks from './hooks/useTasks';
import useBudgetAnalytics from './hooks/useBudgetAnalytics';
import useContributions from './hooks/useContributions';
import useRiskAssessment from './hooks/useRiskAssessment';
import useSwipeAllocator from './hooks/useSwipeAllocator';

// Components
import ProjectConfig from './components/ProjectConfig';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSwipeAllocator from './components/ExpenseSwipeAllocator';
import TaskList from './components/TaskList';
import BudgetSummary from './components/BudgetSummary';
import ContributionChart from './components/ContributionChart';
import ProgressIndicator from './components/ProgressIndicator';
import RiskIndicator from './components/RiskIndicator';
import ExpensePieChart from './components/ExpensePieChart';

const App = () => {
  // 1. Data Management
  const {
    project,
    updateTitle,
    updateBudget,
    updateDeadline,
    addMember,
    removeMember
  } = useProject();

  const {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense
  } = useExpenses();

  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask
  } = useTasks();

  // 2. Analytics & Calculations
  const { totalSpent, remaining, isOverBudget } = useBudgetAnalytics(project.budget, expenses);
  const contributions = useContributions(project.members, expenses);
  const risk = useRiskAssessment(project.deadline, tasks, project.budget, totalSpent);

  // 3. Swipe Allocator (Special Feature)
  const allocator = useSwipeAllocator(expenses, EXPENSE_CATEGORIES, updateExpense);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>{project.title || 'School Project Resource Allocator'}</h1>
      </header>

      <div className="dashboard-grid">
        {/* Left Column: Configuration & Inputs */}
        <div className="dashboard-col">
          <ProjectConfig
            project={project}
            onUpdateTitle={updateTitle}
            onUpdateBudget={updateBudget}
            onUpdateDeadline={updateDeadline}
            onAddMember={addMember}
            onRemoveMember={removeMember}
          />

          <ExpenseForm
            members={project.members}
            categories={EXPENSE_CATEGORIES}
            onSubmit={addExpense}
          />

          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onAdd={addTask}
          />
        </div>

        {/* Middle Column: Allocator & Lists */}
        <div className="dashboard-col">
          {!allocator.isComplete && allocator.uncategorizedCount > 0 && (
            <ExpenseSwipeAllocator
              currentExpense={allocator.currentExpense}
              currentCategory={allocator.currentCategory}
              uncategorizedCount={allocator.uncategorizedCount}
              currentPosition={allocator.currentPosition}
              isComplete={allocator.isComplete}
              onNextCategory={allocator.nextCategory}
              onPreviousCategory={allocator.previousCategory}
              onAssignCategory={allocator.assignCategory}
              onSkip={allocator.skipExpense}
            />
          )}

          <ExpenseList
            expenses={expenses}
            onEdit={updateExpense}
            onDelete={deleteExpense}
          />
        </div>

        {/* Right Column: Analytics & Visualizations */}
        <div className="dashboard-col analytics-panel">
          <RiskIndicator risk={risk} />

          <BudgetSummary
            budget={project.budget}
            totalSpent={totalSpent}
            remaining={remaining}
            isOverBudget={isOverBudget}
          />

          <ProgressIndicator
            completedCount={tasks.filter(t => t.completed).length}
            totalCount={tasks.length}
            percentage={risk.progressPercentage}
          />

          <ContributionChart contributions={contributions} />

          <ExpensePieChart
            expenses={expenses}
            categories={EXPENSE_CATEGORIES}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
