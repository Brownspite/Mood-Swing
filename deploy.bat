@echo off
echo Starting deployment... > deploy.log
git init >> deploy.log 2>&1
git add . >> deploy.log 2>&1
git commit -m "Mood Swing Website - Initial Commit" >> deploy.log 2>&1
git branch -M main >> deploy.log 2>&1
git remote remove origin >> deploy.log 2>&1
git remote add origin https://github.com/Brownspite/Mood-Swing >> deploy.log 2>&1
echo Pushing to remote... >> deploy.log
git push -u origin main >> deploy.log 2>&1
echo Done. >> deploy.log
