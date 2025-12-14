# Task Completion Checklist

## When Completing Implementation Tasks

### 1. Run Tests
Always run the test suite to ensure nothing broke:
```bash
npm test
```

For specific task validation tests:
```bash
npm test -- __tests__/<relevant-test-file>.test.js
```

All tests must pass before marking task as complete.

### 2. Check Linting
From the mobile directory:
```bash
cd mobile
npm run lint
```

Fix any linting errors:
```bash
npm run lint -- --fix
```

### 3. Format Code (if needed)
Ensure code follows Prettier conventions:
```bash
npx prettier --check "src/**/*.{ts,tsx}"
npx prettier --write "src/**/*.{ts,tsx}"  # Auto-format
```

### 4. Update Task Status
Mark the task as completed in `.kiro/specs/moodtracks-mvp/tasks.md`:
```markdown
- [x] 1.3 Firebase プロジェクトを作成しSDKを統合する
```

### 5. Git Commit
Create a meaningful commit:
```bash
git add .
git status  # Review changes
git commit -m "feat: implement task X.Y - description

Task details...

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

### 6. Verify Integration
For tasks involving Firebase or external services:
- Test with Firebase Emulator running
- Verify environment variables are set correctly
- Check that no secrets are committed

### 7. Documentation
Update relevant documentation if needed:
- `README.md` - For user-facing changes
- `FIREBASE_SETUP.md` - For Firebase configuration changes
- Inline comments - For complex logic

## TDD Workflow (Recommended)

1. **Read the validation test** (already written in `__tests__/`)
2. **Run test** - It should fail initially
3. **Implement the feature** - Write minimal code to pass test
4. **Run test again** - Ensure it passes
5. **Refactor** - Improve code quality while keeping tests green
6. **Commit** - With meaningful message

## Before Moving to Next Task

- [ ] All tests passing (`npm test`)
- [ ] No linting errors (`npm run lint`)
- [ ] Code formatted properly
- [ ] Task marked complete in tasks.md
- [ ] Changes committed to git
- [ ] Emulator tested (if applicable)
- [ ] Documentation updated (if needed)

## Common Pitfalls to Avoid

❌ Committing without running tests
❌ Leaving TODO comments without issues
❌ Mixing multiple tasks in one commit
❌ Committing `.env.production` with real credentials
❌ Skipping linting/formatting
❌ Not updating task status in tasks.md
❌ Breaking existing tests

✅ Run tests first
✅ One task per commit (when possible)
✅ Clean commit messages
✅ Keep secrets out of git
✅ Code quality checks
✅ Update task tracking
✅ Maintain test coverage
