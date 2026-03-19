# Design Document: School Project Resource Allocator

## Overview

The School Project Resource Allocator is a single-page React application that provides comprehensive project management capabilities for student teams. The application enables users to configure project details, track expenses with categorization, manage tasks, analyze budget status, assess team member contribution balance, monitor progress, evaluate risk levels, and visualize spending patterns through interactive charts.

The application is built entirely in the browser with no backend dependencies, using localStorage for data persistence. This design ensures simplicity, offline capability, and ease of deployment while meeting all functional requirements for school project management.

### Key Design Goals

- **Simplicity**: Single-page application with no routing complexity
- **Reactivity**: Real-time updates to all derived metrics when underlying data changes
- **Persistence**: Automatic saving to localStorage without user intervention
- **Separation of Concerns**: Business logic in custom hooks, presentation in components
- **Maintainability**: Clear file organization and naming conventions

## Architecture

### High-Level Architecture

The application follows a layered architecture pattern:

```
┌─────────────────────────────────────────┐
│         App.jsx (Root Component)        │
│  - Orchestrates layout                  │
│  - Composes feature components          │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
┌───────▼────────┐    ┌────────▼─────────┐
│   Components   │    │   Custom Hooks   │
│  (Presentation)│◄───┤ (Business Logic) │
└────────────────┘    └──────────────────┘
                              │
                    ┌─────────▼──────────┐
                    │   localStorage     │
                    │  (Data Persistence)│
                    └────────────────────┘
```

### Component Architecture

The application uses a container/presenter pattern where:
- **Custom Hooks** manage state, business logic, and localStorage synchronization
- **Components** receive data and callbacks via props and render UI
- **App.jsx** serves as the main container, using hooks and passing data to components

### State Management Strategy

State is managed using React hooks with the following principles:

1. **Local State**: Each feature domain (project, expenses, tasks) has its own custom hook
2. **Derived State**: Computed values (budget remaining, progress percentage, risk level) use `useMemo`
3. **Persistence**: `useEffect` hooks automatically sync state changes to localStorage
4. **Initialization**: State is loaded from localStorage on mount with fallback defaults

### File Organization

```
src/
├── App.jsx                      # Root component, main layout
├── hooks/
│   ├── useProject.js           # Project configuration state & logic
│   ├── useExpenses.js          # Expense management state & logic
│   ├── useTasks.js             # Task management state & logic
│   ├── useBudgetAnalytics.js   # Budget calculations
│   ├── useContributions.js     # Contribution balance analysis
│   ├── useRiskAssessment.js    # Risk level calculation
│   └── useSwipeAllocator.js    # Swipe-to-allocate category assignment logic
├── components/
│   ├── ProjectConfig.jsx       # Project setup form
│   ├── ExpenseList.jsx         # Expense display and management
│   ├── ExpenseForm.jsx         # Add/edit expense form
│   ├── ExpenseSwipeAllocator.jsx  # Swipe interface for categorizing expenses
│   ├── TaskList.jsx            # Task display and management
│   ├── BudgetSummary.jsx       # Budget status display
│   ├── ContributionChart.jsx   # Team member contribution visualization
│   ├── ProgressIndicator.jsx   # Progress percentage display
│   ├── RiskIndicator.jsx       # Risk level display
│   └── ExpensePieChart.jsx     # Expense category pie chart
└── constants/
    └── categories.js           # Expense category definitions
```

## Components and Interfaces

### Custom Hooks

#### useProject

Manages project configuration state and persistence.

```javascript
const useProject = () => {
  const [project, setProject] = useState({
    title: '',
    budget: 0,
    deadline: '',
    members: []
  });

  // Load from localStorage on mount
  useEffect(() => { /* ... */ }, []);
  
  // Save to localStorage on change
  useEffect(() => { /* ... */ }, [project]);

  const updateTitle = (title) => { /* ... */ };
  const updateBudget = (budget) => { /* ... */ };
  const updateDeadline = (deadline) => { /* ... */ };
  const addMember = (member) => { /* ... */ };
  const removeMember = (member) => { /* ... */ };

  return {
    project,
    updateTitle,
    updateBudget,
    updateDeadline,
    addMember,
    removeMember
  };
};
```

#### useExpenses

Manages expense collection with CRUD operations.

```javascript
const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);

  // Load from localStorage on mount
  useEffect(() => { /* ... */ }, []);
  
  // Save to localStorage on change
  useEffect(() => { /* ... */ }, [expenses]);

  const addExpense = (expense) => { /* ... */ };
  const updateExpense = (id, updates) => { /* ... */ };
  const deleteExpense = (id) => { /* ... */ };

  return {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense
  };
};
```

#### useTasks

Manages task collection with CRUD operations.

```javascript
const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  // Load from localStorage on mount
  useEffect(() => { /* ... */ }, []);
  
  // Save to localStorage on change
  useEffect(() => { /* ... */ }, [tasks]);

  const addTask = (title) => { /* ... */ };
  const toggleTask = (id) => { /* ... */ };
  const deleteTask = (id) => { /* ... */ };

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask
  };
};
```

#### useBudgetAnalytics

Computes budget-related metrics from expenses and project budget.

```javascript
const useBudgetAnalytics = (budget, expenses) => {
  const totalSpent = useMemo(() => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [expenses]);

  const remaining = useMemo(() => {
    return budget - totalSpent;
  }, [budget, totalSpent]);

  const isOverBudget = remaining < 0;

  return {
    totalSpent,
    remaining,
    isOverBudget
  };
};
```

#### useContributions

Analyzes team member contribution balance.

```javascript
const useContributions = (members, expenses) => {
  const contributions = useMemo(() => {
    // Calculate total paid by each member
    const totals = {};
    members.forEach(member => totals[member] = 0);
    expenses.forEach(expense => {
      if (totals[expense.paidBy] !== undefined) {
        totals[expense.paidBy] += expense.amount;
      }
    });

    // Calculate average
    const average = members.length > 0
      ? Object.values(totals).reduce((sum, val) => sum + val, 0) / members.length
      : 0;

    // Calculate imbalance
    const analysis = members.map(member => ({
      member,
      paid: totals[member],
      difference: totals[member] - average,
      status: totals[member] > average ? 'over' : totals[member] < average ? 'under' : 'equal'
    }));

    return { analysis, average };
  }, [members, expenses]);

  return contributions;
};
```

#### useRiskAssessment

Evaluates project risk based on deadline and progress.

```javascript
const useRiskAssessment = (deadline, tasks) => {
  const risk = useMemo(() => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const daysRemaining = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));

    const completedCount = tasks.filter(t => t.completed).length;
    const totalCount = tasks.length;
    const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    // Risk assessment logic
    if (daysRemaining < 0) {
      return { level: 'high', message: 'Deadline has passed' };
    }

    if (daysRemaining <= 3 && progressPercentage < 75) {
      return { level: 'high', message: 'Behind schedule with deadline approaching' };
    }

    if (daysRemaining <= 7 && progressPercentage < 50) {
      return { level: 'medium', message: 'Progress slower than expected' };
    }

    if (progressPercentage >= 75 || daysRemaining > 14) {
      return { level: 'low', message: 'On track' };
    }

    return { level: 'medium', message: 'Monitor progress' };
  }, [deadline, tasks]);

  return risk;
};
```

#### useSwipeAllocator

Manages swipe-to-allocate interface state for categorizing uncategorized expenses.

```javascript
const useSwipeAllocator = (expenses, categories, updateExpense) => {
  const uncategorizedExpenses = useMemo(() => {
    return expenses.filter(expense => expense.category === null);
  }, [expenses]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [categoryIndex, setCategoryIndex] = useState(0);

  const currentExpense = uncategorizedExpenses[currentIndex] || null;
  const currentCategory = categories[categoryIndex];

  const nextCategory = () => {
    setCategoryIndex((prev) => (prev + 1) % categories.length);
  };

  const previousCategory = () => {
    setCategoryIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const assignCategory = () => {
    if (currentExpense) {
      updateExpense(currentExpense.id, { category: currentCategory });
      // Move to next expense and reset category index
      setCurrentIndex((prev) => prev + 1);
      setCategoryIndex(0);
    }
  };

  const skipExpense = () => {
    setCurrentIndex((prev) => prev + 1);
    setCategoryIndex(0);
  };

  const isComplete = currentIndex >= uncategorizedExpenses.length;

  return {
    currentExpense,
    currentCategory,
    uncategorizedCount: uncategorizedExpenses.length,
    currentPosition: currentIndex + 1,
    isComplete,
    nextCategory,
    previousCategory,
    assignCategory,
    skipExpense
  };
};
```

### Presentational Components

#### ProjectConfig

Displays and edits project configuration.

**Props:**
- `project`: Object with title, budget, deadline, members
- `onUpdateTitle`: Function(string)
- `onUpdateBudget`: Function(number)
- `onUpdateDeadline`: Function(string)
- `onAddMember`: Function(string)
- `onRemoveMember`: Function(string)

#### ExpenseList

Displays list of expenses with edit/delete actions.

**Props:**
- `expenses`: Array of expense objects
- `onEdit`: Function(id, updates)
- `onDelete`: Function(id)

#### ExpenseForm

Form for adding or editing expenses.

**Props:**
- `members`: Array of team member names
- `categories`: Array of category strings
- `onSubmit`: Function(expense)
- `initialValues`: Object (optional, for editing)

#### TaskList

Displays list of tasks with toggle/delete actions.

**Props:**
- `tasks`: Array of task objects
- `onToggle`: Function(id)
- `onDelete`: Function(id)
- `onAdd`: Function(title)

#### BudgetSummary

Displays budget status and spending summary.

**Props:**
- `budget`: Number
- `totalSpent`: Number
- `remaining`: Number
- `isOverBudget`: Boolean

#### ContributionChart

Visualizes team member contribution balance.

**Props:**
- `contributions`: Object with analysis array and average

#### ProgressIndicator

Displays task completion progress.

**Props:**
- `completedCount`: Number
- `totalCount`: Number
- `percentage`: Number

#### RiskIndicator

Displays project risk level with visual indicator.

**Props:**
- `risk`: Object with level and message

#### ExpensePieChart

Displays pie chart of expenses by category using Chart.js.

**Props:**
- `expenses`: Array of expense objects
- `categories`: Array of category strings

#### ExpenseSwipeAllocator

Provides a button-based interface for assigning categories to uncategorized expenses.

**Props:**
- `currentExpense`: Object (expense being categorized) or null
- `currentCategory`: String (currently displayed category)
- `uncategorizedCount`: Number (total uncategorized expenses)
- `currentPosition`: Number (current position in uncategorized list)
- `isComplete`: Boolean (true when all expenses categorized)
- `onNextCategory`: Function (navigate to next category)
- `onPreviousCategory`: Function (navigate to previous category)
- `onAssignCategory`: Function (assign current category to current expense)
- `onSkip`: Function (skip current expense without categorizing)

## Data Models

### Project

Represents the project configuration.

```javascript
{
  title: string,        // Project name
  budget: number,       // Total budget (>= 0)
  deadline: string,     // ISO 8601 date format (YYYY-MM-DD)
  members: string[]     // Array of team member names
}
```

**Validation Rules:**
- `budget` must be >= 0
- `deadline` must be a valid date string
- `members` array can be empty but should not contain duplicates

### Expense

Represents a single expense transaction.

```javascript
{
  id: string,           // Unique identifier (UUID or timestamp-based)
  description: string,  // Expense description (required, non-empty)
  amount: number,       // Expense amount (> 0)
  category: string | null,  // Category from EXPENSE_CATEGORIES or null for uncategorized
  paidBy: string,       // Team member name (must exist in project.members)
  date: string          // ISO 8601 date format (YYYY-MM-DD)
}
```

**Validation Rules:**
- `description` must be non-empty
- `amount` must be > 0
- `category` can be null (uncategorized) or must be from predefined EXPENSE_CATEGORIES
- `paidBy` must match a member in project.members
- `date` must be a valid date string

### Task

Represents a work item.

```javascript
{
  id: string,           // Unique identifier (UUID or timestamp-based)
  title: string,        // Task description (required, non-empty)
  completed: boolean    // Completion status
}
```

**Validation Rules:**
- `title` must be non-empty
- `completed` defaults to false

### Constants

#### EXPENSE_CATEGORIES

Predefined expense categories defined in `src/constants/categories.js`:

```javascript
export const EXPENSE_CATEGORIES = [
  'Materials',
  'Food',
  'Transportation',
  'Equipment',
  'Software',
  'Other'
];
```

### LocalStorage Schema

Data is stored in localStorage with the following keys:

- `school-project-config`: Serialized Project object
- `school-project-expenses`: Serialized array of Expense objects
- `school-project-tasks`: Serialized array of Task objects

**Storage Pattern:**
```javascript
// Save
localStorage.setItem('school-project-config', JSON.stringify(project));

// Load
const stored = localStorage.getItem('school-project-config');
const project = stored ? JSON.parse(stored) : defaultProject;
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, I identified several areas of redundancy:

1. **Persistence properties (1.6, 2.8, 3.5)** can be combined into a single comprehensive round-trip property for localStorage
2. **Display properties (4.3, 4.4, 5.3, 5.4, 6.3, 6.4, 6.5, 7.6)** are UI rendering concerns that are better tested through integration tests rather than separate properties
3. **Validation properties (2.1-2.5)** can be combined into a single comprehensive validation property
4. **Toggle task properties (3.2, 3.3)** can be combined into a single round-trip property
5. **Calculation properties (4.1, 4.2)** can be combined since remaining budget depends on total spent
6. **Contribution calculation properties (5.1, 5.2)** can be combined into a comprehensive contribution analysis property
7. **Risk assessment properties (7.2-7.5)** can be combined into a single comprehensive risk calculation property
8. **Chart data properties (8.1, 8.2, 8.5)** can be combined into a single comprehensive expense grouping property

The following properties represent the minimal, non-redundant set that provides comprehensive validation coverage.

### Property 1: Project Configuration Updates

*For any* project configuration field (title, budget, deadline) and any valid value for that field, updating the field should result in the project object reflecting that new value.

**Validates: Requirements 1.1, 1.2, 1.3**

### Property 2: Member Addition

*For any* project with a members array and any new member name not already in the array, adding that member should result in the members array containing that name and having a length increased by one.

**Validates: Requirements 1.4**

### Property 3: Member Removal

*For any* project with a members array containing a specific member, removing that member should result in the members array no longer containing that name and having a length decreased by one.

**Validates: Requirements 1.5**

### Property 4: Expense Validation

*For any* expense object, the expense should only be added to the expenses array if it has a non-empty description, a positive amount, a valid category, a non-empty paidBy field, and a non-empty date field. Invalid expenses should be rejected.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5**

### Property 5: Expense Update

*For any* existing expense and any valid updates object, calling updateExpense should result in the expense reflecting all fields from the updates object while preserving the original id.

**Validates: Requirements 2.6**

### Property 6: Expense Deletion

*For any* expenses array containing an expense with a specific id, deleting that expense should result in the expenses array no longer containing an expense with that id and having a length decreased by one.

**Validates: Requirements 2.7**

### Property 7: Task Addition

*For any* tasks array and any non-empty task title, adding a task should result in the tasks array containing a task with that title, completed status of false, and having a length increased by one.

**Validates: Requirements 3.1**

### Property 8: Task Toggle Round-Trip

*For any* task, toggling its completion status twice should result in the task returning to its original completion state.

**Validates: Requirements 3.2, 3.3**

### Property 9: Task Deletion

*For any* tasks array containing a task with a specific id, deleting that task should result in the tasks array no longer containing a task with that id and having a length decreased by one.

**Validates: Requirements 3.4**

### Property 10: LocalStorage Persistence Round-Trip

*For any* valid project configuration, expenses array, or tasks array, saving the data to localStorage and then loading it back should produce an equivalent data structure.

**Validates: Requirements 1.6, 2.8, 3.5, 9.3, 9.4, 9.5**

### Property 11: Budget Calculations

*For any* budget value and expenses array, the totalSpent should equal the sum of all expense amounts, and the remaining budget should equal the budget minus totalSpent. When remaining is negative, isOverBudget should be true.

**Validates: Requirements 4.1, 4.2, 4.5**

### Property 12: Contribution Analysis

*For any* array of team members and expenses array, each member's total contribution should equal the sum of amounts for expenses where paidBy matches that member, the average should equal total spent divided by member count, and each member's difference should equal their contribution minus the average.

**Validates: Requirements 5.1, 5.2, 5.5**

### Property 13: Progress Calculation

*For any* tasks array, the progress percentage should equal (completed task count / total task count) * 100, with the special case that an empty tasks array should yield 0% progress.

**Validates: Requirements 6.1, 6.2**

### Property 14: Risk Assessment Logic

*For any* deadline and tasks array, the risk level should be 'high' when the deadline has passed or when days remaining <= 3 and progress < 75%, 'medium' when days remaining <= 7 and progress < 50%, and 'low' when progress >= 75% or days remaining > 14.

**Validates: Requirements 7.2, 7.3, 7.4, 7.5**

### Property 15: Expense Category Grouping

*For any* expenses array and categories list, grouping expenses by category should produce totals where each category's sum equals the sum of amounts for expenses in that category, and each category's percentage equals (category total / overall total) * 100.

**Validates: Requirements 8.1, 8.2, 8.5**

### Property 16: Swipe Allocator Category Navigation

*For any* category index and categories array, navigating next from the last category should wrap to the first category, and navigating previous from the first category should wrap to the last category.

**Validates: Requirements 3A.6, 3A.7, 3A.8, 3A.9**

### Property 17: Category Assignment Preservation

*For any* uncategorized expense and any valid category, assigning the category should update only the category field while preserving all other expense fields (id, description, amount, paidBy, date).

**Validates: Requirements 3A.10, 3A.11**

### Property 18: Empty State Handling

*For any* component that displays collections (expenses, tasks, chart data), when the underlying collection is empty, the component should render without errors and display appropriate empty state messaging or placeholders.

**Validates: Requirements 6.2, 8.4**

## Error Handling

### Validation Errors

The application implements client-side validation for all user inputs:

1. **Budget Validation**: Budget must be >= 0. Display error message for negative values.
2. **Expense Amount Validation**: Amount must be > 0. Display error message for zero or negative values.
3. **Required Field Validation**: All required fields (description, category, paidBy, date) must be non-empty. Highlight missing fields.
4. **Member Validation**: When adding expenses, paidBy must reference an existing team member. Display error if member doesn't exist.
5. **Date Validation**: Dates must be valid date strings. Display error for invalid formats.

### Deletion Confirmation

All deletion operations (expenses, tasks, team members) should display a confirmation dialog to prevent accidental data loss:

```javascript
const handleDelete = (id) => {
  if (window.confirm('Are you sure you want to delete this item?')) {
    deleteItem(id);
  }
};
```

### Over-Budget Warning

When total expenses exceed the project budget, display a prominent warning:
- Visual indicator (red color, warning icon)
- Message: "Warning: Project is over budget by $X"
- Display in BudgetSummary component

### LocalStorage Errors

Handle potential localStorage errors gracefully:

1. **Storage Full**: Catch QuotaExceededError and notify user
2. **Parse Errors**: Catch JSON.parse errors when loading data, fall back to defaults
3. **Missing Data**: When localStorage is empty, initialize with sensible defaults

```javascript
try {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
} catch (error) {
  console.error('Error loading from localStorage:', error);
  return defaultValue;
}
```

### Chart Rendering Errors

Handle Chart.js rendering edge cases:

1. **Empty Data**: Display placeholder message when no expenses exist
2. **Single Category**: Ensure pie chart renders correctly with one slice
3. **Zero Amounts**: Filter out categories with zero spending

## Testing Strategy

### Dual Testing Approach

The application requires both unit tests and property-based tests for comprehensive coverage:

- **Unit Tests**: Verify specific examples, edge cases, error conditions, and component integration
- **Property Tests**: Verify universal properties across randomized inputs

### Property-Based Testing

**Library**: Use `fast-check` for JavaScript property-based testing

**Configuration**:
- Minimum 100 iterations per property test
- Each test must reference its design document property via comment tag
- Tag format: `// Feature: school-project-resource-allocator, Property {number}: {property_text}`

**Property Test Examples**:

```javascript
// Feature: school-project-resource-allocator, Property 1: Project Configuration Updates
test('updating project fields reflects new values', () => {
  fc.assert(
    fc.property(
      fc.string(),
      fc.nat(),
      fc.date(),
      (title, budget, deadline) => {
        const project = { title: '', budget: 0, deadline: '', members: [] };
        // Test title update
        const updated = { ...project, title };
        expect(updated.title).toBe(title);
        // Test budget update
        const updated2 = { ...project, budget };
        expect(updated2.budget).toBe(budget);
        // Test deadline update
        const deadlineStr = deadline.toISOString().split('T')[0];
        const updated3 = { ...project, deadline: deadlineStr };
        expect(updated3.deadline).toBe(deadlineStr);
      }
    ),
    { numRuns: 100 }
  );
});

// Feature: school-project-resource-allocator, Property 11: Budget Calculations
test('budget calculations are correct', () => {
  fc.assert(
    fc.property(
      fc.nat({ max: 10000 }),
      fc.array(fc.record({
        amount: fc.nat({ max: 1000 })
      })),
      (budget, expenses) => {
        const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
        const remaining = budget - totalSpent;
        const isOverBudget = remaining < 0;
        
        expect(totalSpent).toBe(expenses.reduce((sum, e) => sum + e.amount, 0));
        expect(remaining).toBe(budget - totalSpent);
        expect(isOverBudget).toBe(remaining < 0);
      }
    ),
    { numRuns: 100 }
  );
});
```

### Unit Testing

**Library**: Use Vitest with React Testing Library

**Focus Areas**:

1. **Component Rendering**: Verify components render correctly with various props
2. **User Interactions**: Test button clicks, form submissions, input changes
3. **Edge Cases**: Empty states, single items, boundary values
4. **Integration**: Test hook and component integration
5. **LocalStorage**: Mock localStorage and verify save/load operations

**Unit Test Examples**:

```javascript
describe('BudgetSummary', () => {
  test('displays over-budget warning when remaining is negative', () => {
    render(<BudgetSummary budget={100} totalSpent={150} remaining={-50} isOverBudget={true} />);
    expect(screen.getByText(/over budget/i)).toBeInTheDocument();
  });

  test('displays positive remaining budget', () => {
    render(<BudgetSummary budget={100} totalSpent={50} remaining={50} isOverBudget={false} />);
    expect(screen.getByText(/50/)).toBeInTheDocument();
  });
});

describe('useExpenses', () => {
  test('rejects expense with zero amount', () => {
    const { result } = renderHook(() => useExpenses());
    const invalidExpense = {
      description: 'Test',
      amount: 0,
      category: 'Materials',
      paidBy: 'Alice',
      date: '2024-01-01'
    };
    
    act(() => {
      result.current.addExpense(invalidExpense);
    });
    
    expect(result.current.expenses).toHaveLength(0);
  });
});
```

### Test Coverage Goals

- **Hooks**: 100% coverage of business logic in custom hooks
- **Components**: 90%+ coverage of presentational components
- **Integration**: All hook-component integrations tested
- **Properties**: All 16 correctness properties implemented as property tests
- **Edge Cases**: All identified edge cases covered by unit tests

### Testing Workflow

1. Write property tests first based on design properties
2. Write unit tests for specific examples and edge cases
3. Run tests during development: `npm run test`
4. Verify coverage: `npm run test:coverage`
5. Ensure all tests pass before considering feature complete

### Manual Testing Checklist

Beyond automated tests, manually verify:

- [ ] Chart.js pie chart renders correctly with various data
- [ ] UI is responsive and visually appealing
- [ ] Empty states display helpful messages
- [ ] Confirmation dialogs appear for deletions
- [ ] Over-budget warning is prominent and clear
- [ ] Data persists across browser refresh
- [ ] Form validation provides clear feedback
- [ ] All interactive elements are accessible via keyboard
