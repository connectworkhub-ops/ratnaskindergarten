$ErrorActionPreference = 'Stop'

$RepoUrl = 'https://github.com/connectworkhub-ops/ratnaskindergarten.git'
$RepoPage = 'https://github.com/connectworkhub-ops/ratnaskindergarten'

function Invoke-Git {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$GitArgs)
    & git @GitArgs
    if ($LASTEXITCODE -ne 0) {
        throw "Git command failed: git $($GitArgs -join ' ')"
    }
}

Write-Host ''
Write-Host "Ratna's Kindergarten — publish V6.8.2 to GitHub" -ForegroundColor Cyan
Write-Host "Target: $RepoPage"
Write-Host ''

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw 'Git is not installed. Install Git for Windows, reopen PowerShell and run this script again.'
}

if (-not (Test-Path 'package.json') -or -not (Test-Path 'public/ratna-homepage.html')) {
    throw 'Run this script from the extracted project root (the folder containing package.json and public/ratna-homepage.html).'
}

$package = Get-Content 'package.json' -Raw | ConvertFrom-Json
if ($package.version -ne '6.8.2') {
    throw "Expected project version 6.8.2, but found $($package.version)."
}

$unsafeFiles = Get-ChildItem -Recurse -Force -File | Where-Object {
    ($_.Name -match '^\.env($|\.)' -and $_.Name -ne '.env.example') -or
    ($_.Extension -match '^\.(pem|key|p12|pfx)$') -or
    ($_.Name -match '^(id_rsa|id_ed25519)(\.pub)?$')
}
if ($unsafeFiles) {
    $unsafeFiles | ForEach-Object { Write-Host "Review before publishing: $($_.FullName)" -ForegroundColor Red }
    throw 'Potential environment or private-key files were found. Remove them before publishing.'
}

Write-Host 'PUBLIC REPOSITORY LICENCE CHECK' -ForegroundColor Yellow
Write-Host 'This project contains Littleo / Elementor-related vendor assets and Font Awesome Pro font files.'
Write-Host 'Confirm that your licences allow those assets to be redistributed in a PUBLIC repository.'
$licenceOk = Read-Host 'Type YES only if you have confirmed the public redistribution rights'
if ($licenceOk -cne 'YES') {
    throw 'Stopped without publishing. Confirm the relevant licences or remove/replace restricted assets first.'
}

if (Test-Path '.git') {
    throw 'A .git folder already exists. This script is intended for the fresh extracted ZIP only; inspect the existing Git repository and push manually.'
}

Write-Host ''
Write-Host 'Checking that the GitHub destination has no existing branches...' -ForegroundColor Cyan
$remoteRefs = & git ls-remote $RepoUrl
if ($LASTEXITCODE -ne 0) {
    throw 'Could not inspect the GitHub destination. Check your network and GitHub authentication, then retry.'
}
if ($remoteRefs) {
    throw 'The GitHub repository is no longer empty. Stopped to avoid overwriting remote history. Clone the repository and merge/copy the project deliberately.'
}

Write-Host ''
Write-Host 'Initializing local Git repository...' -ForegroundColor Cyan
Invoke-Git init
Invoke-Git branch -M main
Invoke-Git remote add origin $RepoUrl
Invoke-Git add -A
Invoke-Git diff --cached --check

Write-Host ''
Write-Host 'Files staged for the initial commit:' -ForegroundColor Cyan
Invoke-Git status --short
Write-Host ''
$commitOk = Read-Host "Type PUSH to create the V6.8.2 initial commit and push it to $RepoPage"
if ($commitOk -cne 'PUSH') {
    throw 'Stopped before committing or pushing. The files remain staged locally.'
}

# Keep commit/tag messages in simple single-quoted variables so the script
# remains easy to parse in Windows PowerShell 5.1 and PowerShell 7+.
$commitMessage = 'Initial commit - Ratnas Kindergarten V6.8.2'
$tagMessage = 'Ratnas Kindergarten V6.8.2'

Invoke-Git commit -m $commitMessage
Invoke-Git tag -a v6.8.2 -m $tagMessage
Invoke-Git push -u origin main
Invoke-Git push origin v6.8.2

Write-Host ''
Write-Host 'V6.8.2 was pushed successfully, including the v6.8.2 version tag.' -ForegroundColor Green
Write-Host $RepoPage -ForegroundColor Cyan
Start-Process $RepoPage
