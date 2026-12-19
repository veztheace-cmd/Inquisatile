# Run from anywhere; keeps D:\ project in sync with outputs
robocopy "C:\Users\UMIN\AppData\Local\Claude-3p\local-agent-mode-sessions\46d260e2\00000000\b79f2c97\outputs\inquisatile" "D:\Inquisatile\Inquisatile" /E /XD node_modules .next /NJH /NJS /NDL
Write-Host "`nRemoving stale route files (keep in sync with deletions in outputs):"
Remove-Item -Recurse -Force "D:\Inquisatile\Inquisatile\src\app\styleguide" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "D:\Inquisatile\Inquisatile\src\app\categories\create-capture" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "D:\Inquisatile\Inquisatile\src\app\categories\read-discover" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "D:\Inquisatile\Inquisatile\src\app\categories\play-explore" -ErrorAction SilentlyContinue
Write-Host "Clearing .next cache to avoid stale type errors after route changes:"
Remove-Item -Recurse -Force "D:\Inquisatile\Inquisatile\.next" -ErrorAction SilentlyContinue
Write-Host "Removing stray files:"
Remove-Item -Force "D:\Inquisatile\Inquisatile\src\content\guides\physical-books-vs-ebooks-reading.md" -ErrorAction SilentlyContinue
Write-Host "Done."
