# Rebasing a Git Branch

To rebase your current branch onto the latest version of main:

1. Run `git fetch origin` to retrieve remote changes.
2. Run `git rebase origin/main` to replay your branch's commits onto the updated main branch.
3. If conflicts occur, resolve them, stage the resolved files, and run `git rebase --continue`.
4. To abandon an in-progress rebase and restore the previous branch state, run `git rebase --abort`.
