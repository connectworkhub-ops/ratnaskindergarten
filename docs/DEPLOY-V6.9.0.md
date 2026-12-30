# Deploy V6.9.0 to the existing Vercel project

## Before copying the release

The earlier V6.8.2 commits in the existing public GitHub repository still contain the old theme/plugin files. A clean working tree does not remove those earlier copies from Git history. Make the existing repository private before pushing this update. If the source repository must be public later, use a new repository with this clean snapshot as its first commit, or arrange a proper history rewrite and verify the result.

Keep a separate backup of the current local V6.8.2 working folder before replacing it.

## Replace the local working tree while preserving its Git connection

1. Download and extract `Ratnas-Kindergarten-V6.9.0-Independent-Source.zip`.
2. Open PowerShell and change the two paths below to your actual locations. `$Repo` must be your existing local clone of `connectworkhub-ops/ratnaskindergarten`; `$Release` must be the extracted `Ratnas-Kindergarten-V6.9.0` folder.
3. Run:

```powershell
$Repo = "D:\Projects\ratnaskindergarten"
$Release = "D:\Downloads\Ratnas-Kindergarten-V6.9.0\Ratnas-Kindergarten-V6.9.0"

if (-not (Test-Path "$Repo\.git")) {
    throw "Repo path does not contain .git. Check the value of `$Repo."
}
if (-not (Test-Path "$Release\package.json")) {
    throw "Release path does not contain package.json. Check the value of `$Release."
}

robocopy $Release $Repo /MIR /XD .git
if ($LASTEXITCODE -ge 8) {
    throw "Robocopy failed with exit code $LASTEXITCODE. Do not commit yet."
}

Set-Location $Repo
npm ci
npm run audit:clean
npm run build
```

`robocopy /MIR` removes old tracked files that are not in the V6.9.0 package, including the previous `public/littleo-*` folders, while `/XD .git` keeps the local Git metadata and remote connection. It also removes local items not present in the clean release (such as stale build output), so take the backup first.

## Commit and push only after the build passes

```powershell
git status --short
git add -A
git commit -m "Release V6.9.0 independent implementation"
git push origin main
```

The existing Vercel project can then build from the updated `main` branch. In Vercel, keep the Framework Preset as **Next.js**, Root Directory as `./`, and all Build Command, Output Directory, Install Command and Development Command overrides OFF. Do not type `Default` into any command field.

## Before public final release

- Replace or verify the licence/permission for all temporary images listed in `IMAGE-REPLACEMENT-TODO.md`.
- Provide approved educator details, FAQ responses and parent feedback.
- Connect and test the enquiry forms with a backend.
- Check every page and responsive navigation after deployment.
