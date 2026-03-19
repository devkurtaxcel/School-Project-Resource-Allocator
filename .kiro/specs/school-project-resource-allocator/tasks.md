# Implementation Plan: School Project Resource Allocator

## Overview

This implementation plan builds a single-page React application for managing school project budgets, expenses, tasks, and team contributions. The application uses React functional components with hooks, localStorage for persistence, and Chart.js for visualizations. The implementation follows a bottom-up approach: starting with constants and data structures, building custom hooks for business logic, creating presentational components, and finally wiring everything together in App.jsx.

The new swipe-to-allocate feature allows users to quickly categorize uncategorized expenses through a simple button-based interface.

## Tasks

- [x] 1. Set up project structure and constants
  - Initialize Vite React project with JavaScript
  - Create directory structure: src/hooks/, src/components/, src/constants/
  - Define EXPENSE_CATEGORIES constant in src/constants/categories.js
  - Install dependencies: react-chartjs-2, chart.js
  - _Requirements: 10.1, 10.2, 10.7_

- [ ] 2. Implement core data management hooks
  - [x] 2.1 Create useProject hook with localStorage persistence
    - Implement project state with title, budget, deadline, members
    - Implement updateTitle, updateBudget, updateDeadline functions
    - Implement addMember and removeMember functions
    - Add localStorage save on state change and load on mount
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 9.3_
  
  - [ ]* 2.2 Write property tests for useProject
    - **Property 1: Project Configuration Updates**
    - **Property 2: Member Addition**
    - **Property 3: Member Removal**
    - **Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5**
  
  - [x] 2.3 Create useExpenses hook with localStorage persistence
    - Implement expenses state as array
    - Implement addExpense with validation (description, amount > 0, paidBy, date required; category optional)
    - Implement updateExpense to modify existing expense
    - Implement deleteExpense to remove expense
    - Add localStorage save on state change and load on mount
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 9.4_
  
  - [ ]* 2.4 Write property tests for useExpenses
    - **Property 4: Expense Validation**
    - **Property 5: Expense Update**
    - **Property 6: Expense Deletion**
    - **Property 10: LocalStorage Persistence Round-Trip (expenses)**
    - **Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 9.4**
  
  - [x] 2.5 Create useTasks hook with localStorage persistence
    - Implement tasks state as array
    - Implement addTask with validation (title required)
    - Implement toggleTask to flip completed status
    - Implement deleteTask to remove task
    - Add localStorage save on state change and load on mount
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 9.5_
  
  - [ ]* 2.6 Write property tests for useTasks
    - **Property 7: Task Addition**
    - **Property 8: Task Toggle Round-Trip**
    - **Property 9: Task Deletion**
    - **Property 10: LocalStorage Persistence Round-Trip (tasks)**
    - **Validates: Requirements 3.1, 3.2, 3.3, 3.4, 9.5**

- [x] 3. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 4. Implement analytics and calculation hooks
  - [x] 4.1 Create useBudgetAnalytics hook
    - Use useMemo to calculate totalSpent from expenses
    - Use useMemo to calculate remaining budget
    - Calculate isOverBudget flag
    - _Requirements: 4.1, 4.2, 4.5_
  
  - [ ]* 4.2 Write property test for useBudgetAnalytics
    - **Property 11: Budget Calculations**
    - **Validates: Requirements 4.1, 4.2, 4.5**
  
  - [x] 4.3 Create useContributions hook
    - Use useMemo to calculate total paid by each member
    - Calculate average contribution per member
    - Calculate difference from average for each member
    - Return analysis array with member, paid, difference, status
    - _Requirements: 5.1, 5.2, 5.5_
  
  - [ ]* 4.4 Write property test for useContributions
    - **Property 12: Contribution Analysis**
    - **Validates: Requirements 5.1, 5.2, 5.5**
  
  - [x] 4.5 Create useRiskAssessment hook
    - Calculate days remaining from deadline
    - Calculate progress percentage from tasks
    - Implement risk level logic (high/medium/low)
    - Return risk object with level and message
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.8, 7.9_
  
  - [ ]* 4.6 Write property test for useRiskAssessment
    - **Property 14: Risk Assessment Logic**
    - **Validates: Requirements 7.2, 7.3, 7.4, 7.5**

- [ ] 5. Implement swipe-to-allocate hook
  - [x] 5.1 Create useSwipeAllocator hook
    - Filter expenses where category is null to get uncategorized list
    - Manage currentIndex state for current expense
    - Manage categoryIndex state for current category
    - Implement nextCategory with wrap-around logic
    - Implement previousCategory with wrap-around logic
    - Implement assignCategory to update expense and move to next
    - Implement skipExpense to move to next without updating
    - Return currentExpense, currentCategory, uncategorizedCount, currentPosition, isComplete
    - _Requirements: 3A.1, 3A.3, 3A.6, 3A.7, 3A.8, 3A.9, 3A.10, 3A.11, 3A.12, 3A.15_
  
  - [ ]* 5.2 Write property tests for useSwipeAllocator
    - **Property 16: Swipe Allocator Category Navigation**
    - **Property 17: Category Assignment Preservation**
    - **Validates: Requirements 3A.6, 3A.7, 3A.8, 3A.9, 3A.10, 3A.11**

- [x] 6. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 7. Implement project configuration components
  - [x] 7.1 Create ProjectConfig component
    - Accept project, onUpdateTitle, onUpdateBudget, onUpdateDeadline, onAddMember, onRemoveMember props
    - Render form inputs for title, budget, deadline
    - Render list of members with remove buttons
    - Render input and button to add new member
    - Implement budget validation (>= 0)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  
  - [ ]* 7.2 Write unit tests for ProjectConfig
    - Test rendering with project data
    - Test form input changes
    - Test member addition and removal
    - Test budget validation error display

- [ ] 8. Implement expense management components
  - [x] 8.1 Create ExpenseForm component
    - Accept members, categories, onSubmit, initialValues props
    - Render form with description, amount, category (optional), paidBy, date fields
    - Implement validation: description non-empty, amount > 0, paidBy required, date required
    - Category field should allow null/empty selection
    - Display validation errors
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_
  
  - [ ]* 8.2 Write unit tests for ExpenseForm
    - Test form submission with valid data
    - Test validation error display for invalid inputs
    - Test optional category field
  
  - [x] 8.3 Create ExpenseList component
    - Accept expenses, onEdit, onDelete props
    - Render table or list of expenses with description, amount, category, paidBy, date
    - Display "Uncategorized" for expenses with null category
    - Render edit and delete buttons for each expense
    - Implement delete confirmation dialog
    - Display empty state message when no expenses
    - _Requirements: 2.7, 2.9, 4.7_
  
  - [ ]* 8.4 Write unit tests for ExpenseList
    - Test rendering with expense data
    - Test empty state display
    - Test delete confirmation dialog
    - Test uncategorized expense display

- [ ] 9. Implement swipe-to-allocate component
  - [x] 9.1 Create ExpenseSwipeAllocator component
    - Accept currentExpense, currentCategory, uncategorizedCount, currentPosition, isComplete, onNextCategory, onPreviousCategory, onAssignCategory, onSkip props
    - Display current expense details (description, amount, paidBy, date)
    - Display current category with Previous and Next buttons
    - Display progress indicator "X of Y expenses categorized"
    - Render "Assign Category" button to confirm assignment
    - Render "Skip" button to skip current expense
    - Display completion message when isComplete is true
    - Hide interface when no uncategorized expenses
    - _Requirements: 3A.2, 3A.3, 3A.4, 3A.5, 3A.6, 3A.7, 3A.10, 3A.12, 3A.13, 3A.14, 3A.15_
  
  - [ ]* 9.2 Write unit tests for ExpenseSwipeAllocator
    - Test rendering with uncategorized expense
    - Test category navigation buttons
    - Test assign and skip functionality
    - Test completion message display
    - Test empty state when no uncategorized expenses

- [x] 10. Implement task management components
  - [x] 10.1 Create TaskList component
    - Accept tasks, onToggle, onDelete, onAdd props
    - Render list of tasks with checkboxes for completion status
    - Render delete button for each task with confirmation dialog
    - Render input and button to add new task
    - Implement task title validation (non-empty)
    - Display empty state message when no tasks
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.6, 6.6_
  
  - [ ]* 10.2 Write unit tests for TaskList
    - Test rendering with task data
    - Test task toggle functionality
    - Test task deletion with confirmation
    - Test task addition with validation
    - Test empty state display

- [x] 11. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 12. Implement analytics display components
  - [x] 12.1 Create BudgetSummary component
    - Accept budget, totalSpent, remaining, isOverBudget props
    - Display total budget, total spent, remaining budget with 2 decimal places
    - Display over-budget warning when isOverBudget is true
    - Style remaining budget in warning color when negative
    - Display empty state when no expenses
    - _Requirements: 4.3, 4.4, 4.5, 4.6, 4.7_
  
  - [ ]* 12.2 Write unit tests for BudgetSummary
    - Test rendering with budget data
    - Test over-budget warning display
    - Test empty state display
  
  - [ ] 12.3 Create ContributionChart component
    - Accept contributions prop (object with analysis array and average)
    - Display each member's total contribution with 2 decimal places
    - Display each member's difference from average with 2 decimal places
    - Indicate whether member paid more or less than average
    - Display empty state when no expenses
    - _Requirements: 5.3, 5.4, 5.5, 5.6, 5.7, 5.8_
  
  - [ ]* 12.4 Write unit tests for ContributionChart
    - Test rendering with contribution data
    - Test display of over/under average indicators
    - Test empty state display
  
  - [~] 12.5 Create ProgressIndicator component
    - Accept completedCount, totalCount, percentage props
    - Display completed count, total count, and percentage
    - Display percentage as whole number
    - Display empty state when no tasks
    - _Requirements: 6.3, 6.4, 6.5, 6.6_
  
  - [ ]* 12.6 Write unit tests for ProgressIndicator
    - Test rendering with progress data
    - Test zero progress display
    - Test empty state display
  
  - [~] 12.7 Create RiskIndicator component
    - Accept risk prop (object with level and message)
    - Display risk level prominently with color coding
    - Display risk message
    - Display days remaining
    - _Requirements: 7.8, 7.9_
  
  - [ ]* 12.8 Write unit tests for RiskIndicator
    - Test rendering with different risk levels
    - Test color coding for risk levels

- [ ] 13. Implement expense visualization component
  - [~] 13.1 Create ExpensePieChart component
    - Accept expenses and categories props
    - Group expenses by category and calculate totals
    - Calculate percentage for each category
    - Render Chart.js pie chart with category breakdown
    - Handle uncategorized expenses (exclude or show as "Uncategorized")
    - Display empty state or placeholder when no expenses
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6_
  
  - [ ]* 13.2 Write property test for expense grouping
    - **Property 15: Expense Category Grouping**
    - **Validates: Requirements 8.1, 8.2, 8.5**
  
  - [ ]* 13.3 Write unit tests for ExpensePieChart
    - Test chart rendering with expense data
    - Test empty state display
    - Test single category rendering
    - Test uncategorized expense handling

- [ ] 14. Wire everything together in App.jsx
  - [~] 14.1 Create App component with all hooks and components
    - Import and use useProject, useExpenses, useTasks hooks
    - Import and use useBudgetAnalytics, useContributions, useRiskAssessment hooks
    - Import and use useSwipeAllocator hook
    - Import EXPENSE_CATEGORIES constant
    - Import all presentational components
    - Pass appropriate props to each component
    - Arrange components in single-page layout
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9_
  
  - [ ]* 14.2 Write integration tests for App
    - Test full user flow: add project, add expense, add task
    - Test data persistence across component interactions
    - Test swipe-to-allocate flow
    - **Property 18: Empty State Handling**
    - **Validates: Requirements 6.2, 8.4**

- [~] 15. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
- The swipe-to-allocate feature is integrated throughout the implementation
- Category field is optional in ExpenseForm, allowing uncategorized expenses
- All expenses (categorized and uncategorized) are included in budget calculations
