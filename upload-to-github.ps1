$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

function Run-Git($Arguments) {
  git @Arguments
  if ($LASTEXITCODE -ne 0) {
    throw "Git command failed: git $($Arguments -join ' ')"
  }
}

Write-Host "Preparing repository..." -ForegroundColor Cyan

if (-not (Test-Path ".git")) {
  Run-Git @("init")
}

Run-Git @("branch", "-M", "main")

$hasName = $false
try { $hasName = [bool](git config user.name) } catch {}
if (-not $hasName) {
  Run-Git @("config", "user.name", "bhy103")
}

$hasEmail = $false
try { $hasEmail = [bool](git config user.email) } catch {}
if (-not $hasEmail) {
  Run-Git @("config", "user.email", "bhy103@users.noreply.github.com")
}

Run-Git @("add", ".")

$pending = git status --porcelain
if ($pending) {
  Run-Git @("commit", "-m", "Initial website structure")
} else {
  Write-Host "No local changes to commit." -ForegroundColor Yellow
}

$remote = git remote
if ($remote -contains "origin") {
  Run-Git @("remote", "set-url", "origin", "https://github.com/bhy103/premium-outdoor-education-site.git")
} else {
  Run-Git @("remote", "add", "origin", "https://github.com/bhy103/premium-outdoor-education-site.git")
}

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
Write-Host "GitHub does not accept account passwords for Git push. Use browser authorization, GitHub Desktop, or a Personal Access Token." -ForegroundColor Yellow

try {
  Run-Git @("push", "-u", "origin", "main")
  Write-Host "Success. Uploaded to https://github.com/bhy103/premium-outdoor-education-site" -ForegroundColor Green
} catch {
  Write-Host "Upload failed at GitHub authentication." -ForegroundColor Red
  Write-Host "Recommended next step: use GitHub Desktop, or create a GitHub Personal Access Token and use that instead of your account password." -ForegroundColor Yellow
  Write-Host $_ -ForegroundColor Red
}

Read-Host "Press Enter to close"
