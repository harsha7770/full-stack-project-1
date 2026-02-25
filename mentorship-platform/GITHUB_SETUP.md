# 📌 Git & GitHub Setup Guide

Complete guide for version control and deployment integration.

## Initial GitHub Setup

### 1. Create GitHub Repository

```bash
# In your project directory
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: MentorHub mentorship platform"

# Create repository on GitHub.com (web UI)
# Name it: mentorship-platform
# Description: Online mentorship and coaching platform using React

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/mentorship-platform.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 2. Create `.gitignore` file

The project already has `.gitignore` but verify it includes:

```
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Production
build/
dist/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Cache
.cache/
```

## Branch Strategy

### Main Branches

**main** - Production-ready code
```bash
git checkout main
```

**develop** - Development branch with latest features
```bash
git checkout develop
```

### Feature Branches

Create a new branch for each feature:
```bash
git checkout -b feature/mentor-matching
# Make changes
git add .
git commit -m "Add mentor matching feature"
git push origin feature/mentor-matching
# Create Pull Request on GitHub
```

## Commit Message Conventions

Use clear, consistent commit messages:

```
feat: Add mentor search functionality
^--^            ^
|               └─> Description
└─> Type

Types:
- feat: New feature
- fix: Bug fix
- docs: Documentation
- style: Code style (formatting)
- refactor: Code refactoring
- test: Adding tests
- chore: Maintenance tasks
```

### Examples

```bash
git commit -m "feat: Add session scheduling page"
git commit -m "fix: Resolve login form validation"
git commit -m "docs: Update API documentation"
git commit -m "refactor: Extract components logic"
```

## Pull Request Process

### 1. Create Feature Branch
```bash
git checkout -b feature/new-feature
```

### 2. Make Changes
```bash
# Make your changes
git add .
git commit -m "feat: Describe your changes"
```

### 3. Push to GitHub
```bash
git push origin feature/new-feature
```

### 4. Create Pull Request on GitHub
- Go to repository
- Click "Compare & pull request"
- Add title and description
- Wait for review
- Merge after approval

### 5. Delete Branch
```bash
git branch -d feature/new-feature
git push origin --delete feature/new-feature
```

## Deployment Automation

### GitHub Actions for Automatic Deployment

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        run: npm install -g vercel && vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

### Setup GitHub Secrets

1. Go to repository Settings
2. Secrets and variables → Actions
3. Add secrets:
   - `VERCEL_TOKEN`: Get from Vercel settings
   - `API_URL`: Your backend API URL

## Collaboration Guidelines

### Code Review Checklist

Before merging a PR, check:
- [ ] Code follows project style
- [ ] All tests pass
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Clear commit messages
- [ ] Updated documentation

### Team Communication

- Use Issues for bug reports and features
- Use Discussions for questions
- Use Projects for task tracking
- Tag reviewers in PRs

## Common Git Commands

```bash
# Check status
git status

# View commit history
git log

# View branch info
git branch -a

# Switch branch
git checkout branch-name

# Create and switch branch
git checkout -b new-branch

# Merge branch into current
git merge branch-name

# View changes
git diff

# Undo changes
git checkout -- filename

# Reset to previous commit
git reset --hard HEAD~1

# Stash changes temporarily
git stash
git stash pop
```

## Setup GitHub Pages (Optional)

Deploy directly from GitHub:

1. Go to Settings → Pages
2. Build and deployment → GitHub Actions
3. Select "Deploy from a branch"
4. Select main/docs branch
5. File site will be published at: `https://username.github.io/repo-name`

## Repository Structure for Teams

```
mentorship-platform/
├── src/               # Source code
├── public/            # Static files
├── docs/              # Documentation
├── .github/
│   ├── workflows/     # CI/CD pipelines
│   └── ISSUE_TEMPLATE/ # Issue templates
├── README.md          # Project overview
├── CONTRIBUTING.md    # Contributing guidelines
├── CODE_OF_CONDUCT.md # Code of conduct
└── .gitignore         # Git ignore rules
```

## Useful GitHub Features

### Issues
- Navigate to Issues tab
- Click "New Issue"
- Add title and description
- Assign to team member
- Add labels (bug, enhancement, documentation)

### Projects
- Create project board
- Add columns: To Do, In Progress, Done
- Drag issues/PRs between columns
- Track team progress

### Milestones
- Create milestone for each release
- Add issues to milestone
- Track progress
- Set due date

## GitHub Best Practices

1. **Commit Frequently**
   - Small, logical commits
   - Easy to revert if needed

2. **Write Clear Messages**
   - Describe what and why
   - Use imperative mood

3. **Keep Main Stable**
   - Only merge tested code
   - Use branch protection rules

4. **Documentation**
   - Update README with changes
   - Document API changes
   - Include examples

5. **Code Review**
   - Request review from team
   - Provide constructive feedback
   - Merge only after approval

## Troubleshooting

### Merge Conflicts
```bash
# When pulling reveals conflicts
git status  # See conflicting files

# Manually edit files to resolve
# Then:
git add .
git commit -m "Resolve merge conflicts"
git push

# Or abort merge
git merge --abort
```

### Accidentally Committed Sensitive Data
```bash
# Remove from last commit
git reset HEAD~1

# Or use git-secrets:
npm install -g git-secrets
git secrets --install
```

### Large Files
```bash
# Install Git LFS for large files
git lfs install

# Track large files
git lfs track "*.psd"
git add .gitattributes
```

## Next Steps

1. ✅ Initialize Git in project
2. ✅ Create GitHub repository
3. ✅ Push code to GitHub
4. ✅ Configure branch protection rules
5. ✅ Set up deployment automation
6. ✅ Invite team members
7. ✅ Start collaborating!

---

**GitHub is now configured and ready for development and deployment!**
