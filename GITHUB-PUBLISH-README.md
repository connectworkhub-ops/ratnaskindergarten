# Publish V6.8.2 to the new GitHub repository

Target repository: https://github.com/connectworkhub-ops/ratnaskindergarten

1. Extract the ZIP.
2. Open PowerShell in the extracted project root — the folder containing `package.json` and `public/ratna-homepage.html`.
3. Run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\PUBLISH-TO-GITHUB.ps1
   ```

4. Review the public redistribution notice. The source bundle contains Littleo / Elementor-related vendor files and Font Awesome Pro font assets. Only type `YES` after confirming that your applicable licences permit public redistribution.
5. Review the staged file list. Type `PUSH` to create the initial commit, push `main`, and publish the `v6.8.2` Git tag.

The script checks for potential `.env` / private-key files and verifies that the remote repository is still empty. It does not force-push or overwrite existing remote history.

GitHub may open a browser window for authentication during `git push`. Authenticate with the GitHub account that owns `connectworkhub-ops/ratnaskindergarten`.
