@echo off
echo ===========================================
echo 🚀 Pushing Mood Swing to GitHub...
echo ===========================================
echo.
echo 1. Initializing Git...
git init

echo.
echo 2. Adding files...
git add .

echo.
echo 3. Committing changes...
git commit -m "Initial commit: Mood Swing Website"

echo.
echo 4. Renaming branch to main...
git branch -M main

echo.
echo 5. Adding remote origin...
git remote remove origin
git remote add origin https://github.com/Brownspite/Mood-Swing

echo.
echo 6. Pushing to GitHub...
echo (You may be asked to sign in)
git push -u origin main

echo.
echo ===========================================
echo ✅ Done! (If there were errors, check above)
echo ===========================================
pause
