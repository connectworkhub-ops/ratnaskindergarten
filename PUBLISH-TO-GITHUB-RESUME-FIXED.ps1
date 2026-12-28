# Ratna's Kindergarten V6.8.2 - safe resume publisher
# Run from the project root (the folder containing package.json and public/ratna-homepage.html).

$ErrorActionPreference = 'Stop'
# PowerShell 7 can convert native stderr into PowerShell errors. Git writes useful
# warnings to stderr, so keep Git's exit code as the authoritative success signal.
$PSNativeCommandUseErrorActionPreference = $false

$RepoUrl = 'https://github.com/connectworkhub-ops/ratnaskindergarten.git'
$RepoPage = 'https://github.com/connectworkhub-ops/ratnaskindergarten'
$CommitMessage = 'Initial commit - Ratnas Kindergarten V6.8.2'
$TagName = 'v6.8.2'
$TagMessage = 'Ratnas Kindergarten V6.8.2'

function Invoke-Git {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$GitArgs)
    & git @GitArgs
    $exitCode = $LASTEXITCODE
    if ($exitCode -ne 0) {
        throw "Git command failed (exit $exitCode): git $($GitArgs -join ' ')"
    }
}

function Get-GitText {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$GitArgs)
    $result = & git @GitArgs 2>$null
    $exitCode = $LASTEXITCODE
    if ($exitCode -ne 0) { return $null }
    return ($result | Out-String).Trim()
}

Write-Host ''
Write-Host "Ratna's Kindergarten - resume V6.8.2 GitHub publishing" -ForegroundColor Cyan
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
    $_.FullName -notmatch '[\\/](\.git|node_modules)[\\/]' -and (
        ($_.Name -match '^\.env($|\.)' -and $_.Name -ne '.env.example') -or
        ($_.Extension -match '^\.(pem|key|p12|pfx)$') -or
        ($_.Name -match '^(id_rsa|id_ed25519)(\.pub)?$')
    )
}
if ($unsafeFiles) {
    $unsafeFiles | ForEach-Object { Write-Host "Review before publishing: $($_.FullName)" -ForegroundColor Red }
    throw 'Potential environment or private-key files were found. Remove them before publishing.'
}

if (-not (Test-Path '.git')) {
    throw 'No local .git folder was found. This resume script expects the repository initialized by the previous attempt.'
}

# Read remotes without deliberately invoking a failing Git command.
$remoteNames = @(git remote)
$remoteExit = $LASTEXITCODE
if ($remoteExit -ne 0) { throw 'Unable to read local Git remotes.' }
if ($remoteNames -contains 'origin') {
    $origin = Get-GitText remote get-url origin
} else {
    Invoke-Git remote add origin $RepoUrl
    $origin = $RepoUrl
}
if ($origin -ne $RepoUrl) {
    throw "The existing origin is '$origin', not the expected '$RepoUrl'. Stopped to protect the other repository."
}

$currentBranch = Get-GitText branch --show-current
if ($currentBranch -ne 'main') {
    Invoke-Git branch -M main
}

Write-Host 'Checking the GitHub destination...' -ForegroundColor Cyan
$remoteRefs = @(& git ls-remote $RepoUrl 2>&1)
$remoteExit = $LASTEXITCODE
if ($remoteExit -ne 0) {
    $remoteRefs | ForEach-Object { Write-Host $_ }
    throw 'Could not inspect the GitHub destination. Check your network and GitHub authentication, then retry.'
}
if ($remoteRefs.Count -gt 0) {
    throw 'The GitHub repository now has remote refs. Stopped rather than risk overwriting remote history. Inspect the repository before continuing.'
}

# --quiet is essential here: a newly initialized repository has no HEAD yet.
# That is the expected first-commit state, not a publishing error.
$head = Get-GitText rev-parse --verify --quiet HEAD
if (-not $head) {
    Write-Host 'No local commit exists yet. Staging project files...' -ForegroundColor Cyan
    Invoke-Git add -A

    $whitespaceOutput = @(& git diff --cached --check 2>&1)
    $whitespaceExit = $LASTEXITCODE
    if ($whitespaceExit -ne 0) {
        Write-Host 'Note: git diff --cached --check found existing whitespace/line-ending issues in bundled vendor files.' -ForegroundColor Yellow
        Write-Host 'These are non-blocking and have been left unchanged.' -ForegroundColor Yellow
        foreach ($line in ($whitespaceOutput | Select-Object -First 8)) {
            Write-Host "  $line" -ForegroundColor DarkYellow
        }
        if ($whitespaceOutput.Count -gt 8) { Write-Host '  ... additional findings omitted' -ForegroundColor DarkYellow }
    } else {
        Write-Host 'Staged whitespace check passed.' -ForegroundColor Green
    }

    $stagedFiles = @(git diff --cached --name-only)
    if ($LASTEXITCODE -ne 0) { throw 'Could not read the staged file list.' }
    if ($stagedFiles.Count -eq 0) { throw 'No staged project files were found. Nothing to commit.' }

    Write-Host ''
    Write-Host ("Staged files: {0}" -f $stagedFiles.Count) -ForegroundColor Cyan
    Invoke-Git status --short
    Write-Host ''

    $licenceOk = Read-Host 'Confirm you have the right to redistribute the included Littleo / Elementor / Font Awesome Pro assets publicly. Type YES'
    if ($licenceOk -cne 'YES') {
        throw 'Stopped before committing or pushing. The files remain staged locally.'
    }

    $commitOk = Read-Host "Type PUSH to create the initial V6.8.2 commit and push it to $RepoPage"
    if ($commitOk -cne 'PUSH') {
        throw 'Stopped before committing or pushing. The local staging area remains intact.'
    }

    Invoke-Git commit -m $CommitMessage
} else {
    $lastSubject = Get-GitText log -1 --pretty=%s
    if ($lastSubject -ne $CommitMessage) {
        throw "A local commit already exists with subject '$lastSubject'. Stopped for manual review."
    }
    Write-Host 'The expected V6.8.2 initial commit already exists locally; it will not be duplicated.' -ForegroundColor Yellow
    $pushOk = Read-Host "Type PUSH to publish the existing V6.8.2 commit to $RepoPage"
    if ($pushOk -cne 'PUSH') {
        throw 'Stopped before pushing. The local commit remains intact.'
    }
}

$existingTag = Get-GitText rev-parse --verify --quiet "refs/tags/$TagName"
if (-not $existingTag) {
    Invoke-Git tag -a $TagName -m $TagMessage
}

Invoke-Git push -u origin main
Invoke-Git push origin $TagName

Write-Host ''
Write-Host 'V6.8.2 was pushed successfully, including the v6.8.2 version tag.' -ForegroundColor Green
Write-Host $RepoPage -ForegroundColor Cyan
Start-Process $RepoPage
