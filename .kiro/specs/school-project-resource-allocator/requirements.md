# Requirements Document

## Introduction

The School Project Resource Allocator is a single-page React application that helps students manage school project budgets, expenses, tasks, and team contributions. The application provides real-time insights into spending patterns, budget status, team member contribution balance, project progress, and risk assessment based on deadlines and task completion.

## Glossary

- **Application**: The School Project Resource Allocator React application
- **User**: A student using the application to manage a school project
- **Project**: A school project with a title, budget, deadline, and team members
- **Expense**: A financial transaction with description, amount, category, paidBy member, and date
- **Task**: A work item that can be marked as complete or incomplete
- **Budget**: The total monetary allocation for the project
- **Category**: A classification for expenses (e.g., Materials, Food, Transportation)
- **Uncategorized_Expense**: An expense that has been created without a category assignment
- **Swipe_Allocator**: An interface for assigning categories to uncategorized expenses
- **Team_Member**: A person assigned to the project who can pay for expenses
- **Contribution_Imbalance**: The difference between what each team member has paid
- **Progress_Percentage**: The ratio of completed tasks to total tasks
- **Risk_Level**: An assessment of project risk based on deadline proximity and task completion
- **LocalStorage**: Browser storage mechanism for persisting application data

## Requirements

### Requirement 1: Project Configuration

**User Story:** As a user, I want to set up my project with basic information, so that I can track it effectively.

#### Acceptance Criteria

1. WHEN the User provides a project title, THE Application SHALL store the project title
2. WHEN the User provides a budget value, THE Application SHALL validate that the budget is greater than or equal to zero
3. WHEN the User provides a deadline, THE Application SHALL store the deadline in ISO 8601 date format
4. WHEN the User adds a team member name, THE Application SHALL add the team member to the project
5. WHEN the User removes a team member, THE Application SHALL remove the team member from the project
6. WHEN project configuration changes, THE Application SHALL persist the configuration to LocalStorage within 100 milliseconds

### Requirement 2: Expense Management

**User Story:** As a user, I want to add and manage expenses, so that I can track project spending.

#### Acceptance Criteria

1. WHEN the User submits an expense without a description, THE Application SHALL reject the submission and display an error message
2. WHEN the User submits an expense with an amount less than or equal to zero, THE Application SHALL reject the submission and display an error message
3. WHEN the User submits an expense without a paidBy team member, THE Application SHALL reject the submission and display an error message
4. WHEN the User submits an expense without a date, THE Application SHALL reject the submission and display an error message
5. WHEN the User submits a valid expense without a category, THE Application SHALL create the expense with category set to null
6. WHEN the User submits a valid expense with a category, THE Application SHALL create the expense with the specified category
7. WHEN the User submits a valid expense, THE Application SHALL create the expense with a unique identifier
8. WHEN the User edits an expense, THE Application SHALL update the expense with the new values
9. WHEN the User requests to delete an expense, THE Application SHALL display a confirmation dialog
10. WHEN the User confirms expense deletion, THE Application SHALL remove the expense
11. WHEN expenses change, THE Application SHALL persist all expenses to LocalStorage within 100 milliseconds

### Requirement 3: Task Management

**User Story:** As a user, I want to manage project tasks, so that I can track work completion.

#### Acceptance Criteria

1. WHEN the User submits a task without a title, THE Application SHALL reject the submission and display an error message
2. WHEN the User submits a valid task, THE Application SHALL create the task with a unique identifier and completed status set to false
3. WHEN the User marks a task as complete, THE Application SHALL update the task completed status to true
4. WHEN the User marks a task as incomplete, THE Application SHALL update the task completed status to false
5. WHEN the User requests to delete a task, THE Application SHALL display a confirmation dialog
6. WHEN the User confirms task deletion, THE Application SHALL remove the task
7. WHEN tasks change, THE Application SHALL persist all tasks to LocalStorage within 100 milliseconds

### Requirement 3A: Swipe-to-Allocate Category Assignment

**User Story:** As a user, I want to assign categories to uncategorized expenses through a swipe interface, so that I can quickly categorize expenses after creation.

#### Acceptance Criteria

1. THE Application SHALL filter expenses where category is null to create an uncategorized expenses list
2. WHEN there are uncategorized expenses, THE Application SHALL display the count of uncategorized expenses
3. WHEN the User opens the Swipe_Allocator, THE Application SHALL display one uncategorized expense at a time
4. THE Swipe_Allocator SHALL display the expense description, amount, paidBy, and date
5. THE Swipe_Allocator SHALL display the current category option from EXPENSE_CATEGORIES
6. WHEN the User navigates to the next category option, THE Swipe_Allocator SHALL display the next category in EXPENSE_CATEGORIES
7. WHEN the User navigates to the previous category option, THE Swipe_Allocator SHALL display the previous category in EXPENSE_CATEGORIES
8. WHEN the User is at the last category and navigates next, THE Swipe_Allocator SHALL wrap to the first category
9. WHEN the User is at the first category and navigates previous, THE Swipe_Allocator SHALL wrap to the last category
10. WHEN the User confirms category assignment, THE Application SHALL update the expense category field to the displayed category
11. WHEN the User confirms category assignment, THE Application SHALL preserve all other expense fields (id, description, amount, paidBy, date)
12. WHEN the User confirms category assignment, THE Swipe_Allocator SHALL display the next uncategorized expense
13. WHEN there are no more uncategorized expenses, THE Swipe_Allocator SHALL display a completion message
14. THE Swipe_Allocator SHALL display progress as "X of Y expenses categorized"
15. WHEN the User skips an expense, THE Swipe_Allocator SHALL move to the next uncategorized expense without updating the category

### Requirement 4: Budget Tracking

**User Story:** As a user, I want to see budget status, so that I know how much money remains.

#### Acceptance Criteria

1. THE Application SHALL calculate total spent as the sum of all expense amounts
2. THE Application SHALL calculate remaining budget as total budget minus total spent
3. THE Application SHALL display the total spent amount with two decimal places
4. THE Application SHALL display the remaining budget amount with two decimal places
5. WHEN remaining budget is less than zero, THE Application SHALL display the remaining budget in a warning style
6. WHEN the User attempts to add an expense that would exceed the total budget, THE Application SHALL display a warning message
7. WHEN there are no expenses, THE Application SHALL display a message indicating no expenses have been recorded

### Requirement 5: Contribution Balance Analysis

**User Story:** As a user, I want to see contribution imbalance between team members, so that I can ensure fair cost sharing.

#### Acceptance Criteria

1. THE Application SHALL calculate the total amount paid by each team member as the sum of expenses where paidBy matches the team member
2. THE Application SHALL calculate the average contribution per team member as total spent divided by number of team members
3. THE Application SHALL display each team member's total contribution with two decimal places
4. THE Application SHALL calculate the difference between each member's contribution and the average contribution
5. THE Application SHALL display each member's contribution difference with two decimal places
6. WHEN a member's contribution is above average, THE Application SHALL indicate the member has paid more than average
7. WHEN a member's contribution is below average, THE Application SHALL indicate the member has paid less than average
8. WHEN there are no expenses, THE Application SHALL display a message indicating no contributions have been recorded

### Requirement 6: Progress Tracking

**User Story:** As a user, I want to see project progress, so that I know how much work is complete.

#### Acceptance Criteria

1. THE Application SHALL calculate Progress_Percentage as the ratio of completed tasks to total tasks multiplied by 100
2. WHEN there are zero tasks, THE Application SHALL display Progress_Percentage as zero
3. THE Application SHALL display the Progress_Percentage as a whole number
4. THE Application SHALL display the count of completed tasks
5. THE Application SHALL display the count of total tasks
6. WHEN there are no tasks, THE Application SHALL display a message indicating no tasks have been created

### Requirement 7: Risk Assessment

**User Story:** As a user, I want to see project risk level, so that I can identify potential issues early.

#### Acceptance Criteria

1. THE Application SHALL calculate days remaining as the difference between the deadline and the current date
2. THE Application SHALL calculate time elapsed percentage as days passed divided by total project duration multiplied by 100
3. THE Application SHALL calculate budget spent percentage as total spent divided by total budget multiplied by 100
4. WHEN time elapsed percentage is less than 50 and budget spent percentage is less than 50, THE Application SHALL display Risk_Level as "On Track"
5. WHEN time elapsed percentage is greater than 75 and Progress_Percentage is less than 50, THE Application SHALL display Risk_Level as "Behind Schedule"
6. WHEN budget spent percentage exceeds time elapsed percentage by more than 25 percentage points, THE Application SHALL display Risk_Level as "Over Budget Risk"
7. WHEN none of the above conditions apply, THE Application SHALL display Risk_Level as "At Risk"
8. THE Application SHALL display the current Risk_Level prominently
9. THE Application SHALL display the days remaining until the deadline

### Requirement 8: Expense Visualization

**User Story:** As a user, I want to see a pie chart of expenses by category, so that I can understand spending patterns.

#### Acceptance Criteria

1. THE Application SHALL group expenses by Category
2. THE Application SHALL calculate the total amount spent per Category
3. THE Application SHALL display a pie chart showing expense breakdown by Category
4. WHEN there are no expenses, THE Application SHALL display an empty or placeholder chart
5. THE Application SHALL display the percentage of total spending for each Category in the chart
6. WHEN there are uncategorized expenses (category is null), THE Application SHALL either exclude them from the chart or display them as "Uncategorized"

### Requirement 9: Data Persistence

**User Story:** As a user, I want my data to persist between sessions, so that I don't lose my work.

#### Acceptance Criteria

1. WHEN the User closes the Application, THE Application SHALL save all data to LocalStorage
2. WHEN the User reopens the Application, THE Application SHALL load all data from LocalStorage
3. THE Application SHALL persist project configuration to LocalStorage
4. THE Application SHALL persist all expenses to LocalStorage
5. THE Application SHALL persist all tasks to LocalStorage

### Requirement 10: React Architecture

**User Story:** As a developer, I want the application to follow React best practices, so that the code is maintainable.

#### Acceptance Criteria

1. THE Application SHALL use React functional components exclusively
2. THE Application SHALL use React Hooks for state management
3. THE Application SHALL use useState for component state
4. THE Application SHALL use useEffect for side effects
5. THE Application SHALL use useMemo for computed values
6. THE Application SHALL implement custom hooks for business logic
7. THE Application SHALL not implement routing
8. THE Application SHALL not implement backend communication
9. THE Application SHALL render as a single-page application
