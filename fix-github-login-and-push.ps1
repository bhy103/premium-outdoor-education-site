$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

Write-Host "Fixing GitHub upload authentication..." -ForegroundColor Cyan
Write-Host "This script will not ask for your GitHub password." -ForegroundColor Yellow

if (-not (Test-Path ".git")) {
  git init
}

git branch -M main

git config user.name "bhy103"
git config user.email "bhy103@users.noreply.github.com"

$remote = git remote
if ($remote -contains "origin") {
  git remote set-url origin "https://github.com/bhy103/premium-outdoor-education-site.git"
} else {
  git remote add origin "https://github.com/bhy103/premium-outdoor-education-site.git"
}

Write-Host "Removing old/incorrect GitHub password credential if it exists..." -ForegroundColor Cyan
$credentialText = "protocol=https" + [Environment]::NewLine + "host=github.com" + [Environment]::NewLine + [Environment]::NewLine
$credentialText | git credential reject

Write-Host "Committing latest local changes..." -ForegroundColor Cyan
git add .
$pending = git status --porcelain
if ($pending) {
  git commit -m "Update website structure"
} else {
  Write-Host "No new local changes to commit." -ForegroundColor Yellow
}

Write-Host "Now pushing to GitHub..." -ForegroundColor Cyan
Write-Host "If a GitHub login window opens, sign in there and approve access." -ForegroundColor Yellow
Write-Host "If the terminal asks for a password, DO NOT type your GitHub password. Close it and tell Codex." -ForegroundColor Red

git push -u origin main

if ($LASTEXITCODE -eq 0) {
  Write-Host "Success! Uploaded to: https://github.com/bhy103/premium-outdoor-education-site" -ForegroundColor Green
} else {
  Write-Host "Upload still failed. The best next option is GitHub Desktop." -ForegroundColor Red
}

Read-Host "Press Enter to close"
