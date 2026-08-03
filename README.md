# Practice Project

A tiny HTML/CSS/JS site made for practicing Git and Azure DevOps Repos.
There's nothing complex here on purpose — the point is the workflow, not the code.

## Files
- `index.html` — the page structure
- `style.css` — styling
- `script.js` — a small click-counter script
- `.gitignore` — common files to exclude from version control

## How to use this to practice Azure DevOps

### 1. Push it to your Azure DevOps repo
```bash
cd sample-project
git init
git add .
git commit -m "Initial commit: simple practice project"
git branch -M main
git remote add origin https://dev.azure.com/lankeshavikans/test%20project/_git/test%20project
git push -u origin main
```
(Replace the remote URL with whatever your actual repo URL is — copy it from the
**Repos → Clone** button in Azure DevOps.)

### 2. Practice branching
```bash
git checkout -b feature/update-header
```
Then open `index.html`, change the `<h1>` text, save, and:
```bash
git add .
git commit -m "Update header text"
git push -u origin feature/update-header
```

### 3. Open a Pull Request
Go to your repo in Azure DevOps → you'll see a prompt to create a PR from your
new branch. Open it, review the diff, then complete/merge it into `main`.

### 4. Link it to a work item
Create a Task or Bug on **Boards** first, note its ID (e.g., #3), then reference
it in a commit message like:
```bash
git commit -m "Update header text #3"
```
This links the commit to that work item automatically.

### Ideas for more practice
- Add a new section to `index.html` and open a separate PR
- Introduce a small bug on a branch, then fix it in a follow-up commit
- Try requiring a PR reviewer via branch policies before merge is allowed
