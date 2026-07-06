$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

Write-Host "Preparing repository..." -ForegroundColor Cyan

if (-not (Test-Path ".git")) {
  git init
}

git branch -M main

$hasName = $false
try { $hasName = [bool](git config user.name) } catch {}
if (-not $hasName) {
  git config user.name "bhy103"
}

$hasEmail = $false
try { $hasEmail = [bool](git config user.email) } catch {}
if (-not $hasEmail) {
  git config user.email "bhy103@users.noreply.github.com"
}

git add .

$pending = git status --porcelain
if ($pending) {
  git commit -m "Initial website structure"
} else {
  Write-Host "No local changes to commit." -ForegroundColor Yellow
}

$remote = git remote
if ($remote -contains "origin") {
  git remote set-url origin "https://github.com/bhy103/premium-outdoor-education-site.git"
} else {
  git remote add origin "https://github.com/bhy103/premium-outdoor-education-site.git"
}

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
Write-Host "If Git asks you to sign in, use the browser/GitHub authorization window. Do not type your account password into the terminal." -ForegroundColor Yellow

git push -u origin main

Write-Host "Done. Uploaded to https://github.com/bhy103/premium-outdoor-education-site" -ForegroundColor Green
Read-Host "Press Enter to close"
