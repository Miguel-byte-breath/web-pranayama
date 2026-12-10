# bump-version.ps1
# Sube la version del proyecto Respira en un solo paso:
# lee/escribe VERSION.txt y propaga el numero a service-worker.js e index.html.
#
# Uso:
#   .\bump-version.ps1                → sube el ultimo numero en 1 (patch bump automatico)
#   .\bump-version.ps1 -NewVersion 3.1.0   → fija una version concreta

param(
    [string]$NewVersion
)

if (-not (Test-Path VERSION.txt)) {
    Write-Host "ERROR: no encuentro VERSION.txt en esta carpeta. Ejecuta esto desde la raiz del proyecto." -ForegroundColor Red
    exit 1
}

$current = (Get-Content VERSION.txt -Raw).Trim()

if (-not $NewVersion) {
    $parts = $current.Split('.')
    if ($parts.Length -ne 3) {
        Write-Host "ERROR: VERSION.txt no tiene formato X.Y.Z (tiene: '$current')" -ForegroundColor Red
        exit 1
    }
    $parts[2] = [int]$parts[2] + 1
    $NewVersion = $parts -join '.'
}

Write-Host "Version actual: $current"
Write-Host "Version nueva:  $NewVersion"
Write-Host ""

# 1. VERSION.txt
Set-Content -Path VERSION.txt -Value $NewVersion -NoNewline

# 2. service-worker.js -> CACHE_NAME
(Get-Content service-worker.js) -replace "const CACHE_NAME = 'respira-v[\d\.]+';", "const CACHE_NAME = 'respira-v$NewVersion';" | Set-Content service-worker.js

# 3. index.html -> los dos querystring ?v=
(Get-Content index.html) `
    -replace 'style\.css\?v=[\d\.]+', "style.css?v=$NewVersion" `
    -replace 'app\.js\?v=[\d\.]+', "app.js?v=$NewVersion" `
    | Set-Content index.html

Write-Host "OK: VERSION.txt, service-worker.js e index.html actualizados a v$NewVersion" -ForegroundColor Green
Write-Host "Revisa con 'git diff' y luego commitea." -ForegroundColor Cyan
