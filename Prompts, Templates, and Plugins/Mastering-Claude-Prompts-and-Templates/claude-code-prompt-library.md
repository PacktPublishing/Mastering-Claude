# Claude Code Prompt Library

29 ready-to-copy prompts for Claude Code. Replace file paths and anything in [brackets] with the details of your own project.

## Getting Started

### 1. Understand a new codebase

```text
Explore this codebase and give me a high-level overview: what it does, the tech stack,
the folder structure, and the main entry points. Don't change any files.
```

### 2. Generate CLAUDE.md

```text
/init
# Then review and customize the generated CLAUDE.md
```

### 3. Understand a specific file

```text
Explain @src/lib/auth.ts in plain English. What does each function do,
what are the edge cases, and what patterns does it use?
```

### 4. Find where something happens

```text
Where in this codebase does user authentication happen? Show me the flow
from login request to session creation. Don't modify anything.
```

## Writing Code

### 5. Build a feature

```text
Build a user registration form with email/password validation.
Use our existing component patterns. Write tests. Don't touch unrelated files.
```

### 6. Add an API endpoint

```text
Create a REST API endpoint POST /api/users that validates input with Zod,
creates a user in the database, and returns 201. Add error handling and tests.
```

### 7. Implement from spec

```text
Here's the spec: [paste spec]. Implement it step by step.
After each step, run the tests. Stop and ask me if any test fails.
```

### 8. Scaffold a new module

```text
Create a new module for payment processing with:
- Types in /src/types/payment.ts
- Service in /src/lib/payment-service.ts
- API route in /src/app/api/payments/route.ts
- Tests for the service
```

## Debugging

### 9. Fix a bug

```text
This error appears when I click submit: [paste error]. Find the root cause,
explain why it happens, fix it, and add a test that would have caught it.
```

### 10. Debug a test failure

```text
npm test fails on auth.test.ts with: [paste error].
Don't just make the test pass - find and fix the actual bug.
```

### 11. Trace a data flow

```text
The checkout total shows $0 for some users. Trace the data flow from
cart items to the total calculation. Find where the bug is.
```

### 12. Performance issue

```text
The /api/products endpoint takes 3+ seconds. Profile the code,
identify bottlenecks, and suggest fixes. Don't change anything yet - just analyze.
```

## Refactoring

### 13. Extract a reusable function

```text
@src/components/Dashboard.tsx has duplicated data fetching logic.
Extract it into a custom hook. Make sure all existing behavior is preserved.
Run tests after.
```

### 14. Simplify complex code

```text
@src/lib/pricing.ts is hard to follow. Refactor for readability:
- Break into smaller functions
- Add clear variable names
- Add JSDoc comments
Don't change the behavior. Run tests after each change.
```

### 15. Modernize old code

```text
Update @src/utils/api-client.js to TypeScript:
- Add proper types
- Replace callbacks with async/await
- Keep the same public API
- Run tests to verify nothing breaks
```

### 16. Remove dead code

```text
Find and remove all unused exports, unreachable code, and dead imports
in /src/lib/. Use grep to verify nothing references them before deleting.
```

## Testing

### 17. Write tests for a file

```text
Write comprehensive tests for @src/lib/cart-service.ts.
Cover: happy path, edge cases, error cases. Use describe/it pattern.
Mock external dependencies. Run tests when done.
```

### 18. Increase test coverage

```text
Run the test suite and identify files with low or no coverage.
Write tests for the 3 most critical untested files. Focus on business logic.
```

### 19. Write an integration test

```text
Write an integration test for the checkout flow:
1. Add items to cart
2. Apply discount code
3. Process payment
4. Verify order is created
Mock only external APIs (payment gateway).
```

### 20. Fix flaky tests

```text
These tests fail intermittently: [list]. Investigate why they're flaky.
Common causes: timing issues, shared state, external dependencies.
Fix them to be deterministic.
```

## Code Review & Quality

### 21. Review my changes

```text
Review all uncommitted changes (git diff). Focus on:
1. Logic errors and bugs
2. Security issues
3. Missing error handling
Don't comment on style. Give concrete fixes for each issue.
```

### 22. Security audit

```text
Audit this codebase for security vulnerabilities:
- SQL/NoSQL injection
- XSS opportunities
- Auth bypass
- Exposed secrets
- Missing input validation
Prioritize by severity. Give specific fixes.
```

### 23. Pre-PR checklist

```text
I'm about to open a PR. Check:
- All tests pass
- No console.logs left
- No hardcoded values
- Types are correct
- Error handling is complete
- New code has tests
```

## Git & Workflow

### 24. Generate commit message

```text
Look at my staged changes (git diff --staged) and generate
a conventional commit message. Format: type(scope): subject + body explaining WHY.
```

### 25. Create a PR description

```text
Based on all commits since main (git log main..HEAD), write a PR description:
- What changed and why
- How to test it
- Any breaking changes
- Screenshots needed?
```

### 26. Interactive rebase help

```text
I have 12 messy commits on this branch. Help me interactive rebase
to clean them into logical, atomic commits. Show me the rebase plan first.
```

## Documentation

### 27. Generate README

```text
Create a README.md for this project with:
- What it does (1 paragraph)
- Quick start (install + run)
- Environment variables needed
- Project structure overview
- How to contribute
```

### 28. Document an API

```text
Generate API documentation for all routes in /src/app/api/.
For each endpoint: method, path, request body, response, error codes.
Format as Markdown.
```

### 29. Add inline docs

```text
Add JSDoc comments to all exported functions in @src/lib/.
Include: description, @param types, @returns, @throws, @example.
```
