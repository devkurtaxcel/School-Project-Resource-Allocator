---
inclusion: always
---

# School Project Resource Allocator

## Project Scope

Single-page React application for managing one school project with budget tracking, expense management, task tracking, and team contribution analysis.

## Core Features

- Project configuration: title, budget, deadline, team members
- Expense tracking: add, edit, delete with categorization and member attribution
- Task management: create, complete, delete tasks
- Budget analytics: remaining budget, spending by category, member contributions
- Progress indicators: completion percentage, risk status based on deadline

## Technology Constraints

MUST use:
- React functional components with hooks (useState, useEffect, useMemo)
- Vite as build tool
- JavaScript (NOT TypeScript)
- localStorage for data persistence
- Chart.js via react-chartjs-2 for visualizations

MUST NOT use:
- Class components
- TypeScript
- React Router or any routing
- Backend APIs or databases
- Authentication systems
- External state management (Redux, Zustand, etc.)
- UI component libraries (Material-UI, Ant Design, etc.)

## Architecture Patterns

### File Organization
```
src/
  hooks/          # Custom hooks for business logic
  components/     # Presentational components
  constants/      # Expense categories, etc.
```

### Component Design
- Components should be presentational (receive props, render UI)
- Business logic belongs in custom hooks in `src/hooks/`
- Single-page layout (all content in App.jsx, no routing)
- Lift state to appropriate level to avoid prop drilling

### State Management
- Use React hooks exclusively
- Persist to localStorage on state changes
- Load from localStorage on mount
- Pattern: `useEffect(() => { localStorage.setItem(key, JSON.stringify(data)) }, [data])`

## Data Models

```javascript
// Project
{
  title: string,
  budget: number,
  deadline: string,  // ISO 8601 date format
  members: string[]
}

// Expense
{
  id: string,
  description: string,
  amount: number,
  category: string,
  paidBy: string,    // member name
  date: string       // ISO 8601 date format
}

// Task
{
  id: string,
  title: string,
  completed: boolean
}
```

Expense categories MUST be defined as a constant array (e.g., in `src/constants/categories.js`).

## Naming Conventions

- Custom hooks: `use[Feature].js` (useProject.js, useExpenses.js, useTasks.js)
- Components: PascalCase with .jsx extension (ExpenseList.jsx, BudgetSummary.jsx)
- Event handlers: `handle[Action]` (handleAddExpense, handleDeleteTask)
- Constants: UPPER_SNAKE_CASE (EXPENSE_CATEGORIES)

## Validation Requirements

When implementing forms or data mutations:
- Budget MUST be >= 0
- Expense amount MUST be > 0
- All required fields MUST be filled before submission
- Total expenses MUST NOT exceed total budget (warn user)
- Deletion operations MUST show confirmation dialog

## UI/UX Requirements

- Display empty states with helpful messages when no data exists
- Budget remaining MUST be prominently displayed
- Contribution imbalance MUST be clearly visualized (who paid more/less)
- Project risk status MUST be calculated and displayed:
  - "On Track": < 50% time elapsed, < 50% budget spent
  - "At Risk": time/budget ratio imbalanced
  - "Behind Schedule": > 75% time elapsed, < 50% tasks complete
- Charts MUST update reactively when underlying data changes

## Code Style

- Use arrow functions for components: `const MyComponent = () => { ... }`
- Use arrow functions for event handlers: `const handleClick = () => { ... }`
- Extract complex logic into custom hooks
- Keep JSX readable with proper indentation
- Use destructuring for props and state

## Implementation Guidelines

When adding features:
1. Create custom hook for business logic first
2. Build presentational component that uses the hook
3. Add localStorage persistence in the hook
4. Implement validation before state updates
5. Add empty states and error handling
6. Test with Chart.js integration if applicable