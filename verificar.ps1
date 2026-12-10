# verificar.ps1
# Comprobacion de salud del proyecto Respira antes de hacer commit/push.
# Corre siempre en tu PowerShell real (nunca fiarse del sandbox de Claude).
#
# Uso:
#   .\verificar.ps1

Write-Host "== Verificando Respira antes de commit ==" -ForegroundColor Cyan
Write-Host ""

$ok = $true

# 1. Version de referencia
if (-not (Test-Path VERSION.txt)) {
    Write-Host "AVISO: no existe VERSION.txt (créalo o corre bump-version.ps1 una vez)" -ForegroundColor Yellow
    $version = $null
} else {
    $version = (Get-Content VERSION.txt -Raw).Trim()
    Write-Host "Version esperada (VERSION.txt): $version"
}

# 2. CACHE_NAME en service-worker.js
$swMatch = Select-String -Path service-worker.js -Pattern "CACHE_NAME = 'respira-v([\d\.]+)'"
if ($swMatch) {
    $swVersion = $swMatch.Matches[0].Groups[1].Value
    if ($version -and $swVersion -ne $version) {
        Write-Host "MISMATCH: service-worker.js tiene v$swVersion, esperado v$version" -ForegroundColor Red
        $ok = $false
    } else {
        Write-Host "OK: service-worker.js -> v$swVersion" -ForegroundColor Green
    }
} else {
    Write-Host "ERROR: no encuentro CACHE_NAME en service-worker.js" -ForegroundColor Red
    $ok = $false
}

# 3. Querystrings en index.html
$cssMatch = Select-String -Path index.html -Pattern 'style\.css\?v=([\d\.]+)'
$jsMatch  = Select-String -Path index.html -Pattern 'app\.js\?v=([\d\.]+)'

if ($cssMatch) {
    $cssVersion = $cssMatch.Matches[0].Groups[1].Value
    if ($version -and $cssVersion -ne $version) {
        Write-Host "MISMATCH: style.css?v= es $cssVersion, esperado $version" -ForegroundColor Red
        $ok = $false
    } else {
        Write-Host "OK: style.css?v= -> $cssVersion" -ForegroundColor Green
    }
} else {
    Write-Host "ERROR: no encuentro style.css?v= en index.html" -ForegroundColor Red
    $ok = $false
}

if ($jsMatch) {
    $jsVersion = $jsMatch.Matches[0].Groups[1].Value
    if ($version -and $jsVersion -ne $version) {
        Write-Host "MISMATCH: app.js?v= es $jsVersion, esperado $version" -ForegroundColor Red
        $ok = $false
    } else {
        Write-Host "OK: app.js?v= -> $jsVersion" -ForegroundColor Green
    }
} else {
    Write-Host "ERROR: no encuentro app.js?v= en index.html" -ForegroundColor Red
    $ok = $false
}

# 4. Sintaxis de app.js (solo si hay Node instalado)
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCmd) {
    node --check app.js
    if ($LASTEXITCODE -eq 0) {
        Write-Host "OK: app.js es JavaScript valido" -ForegroundColor Green
    } else {
        Write-Host "ERROR: app.js tiene un error de sintaxis" -ForegroundColor Red
        $ok = $false
    }
} else {
    Write-Host "(Node no instalado - se salta la comprobacion de sintaxis de app.js)" -ForegroundColor DarkGray
}

# 5. Aviso de posible truncacion: comparar lineas actuales vs el ultimo commit
Write-Host ""
foreach ($f in @('app.js', 'style.css', 'index.html')) {
    $currentLines = (Get-Content $f | Measure-Object -Line).Lines
    $committedRaw = git show HEAD:$f 2>$null
    if ($committedRaw) {
        $committedLines = ($committedRaw | Measure-Object -Line).Lines
        $diff = $currentLines - $committedLines
        if ($diff -lt -20) {
            Write-Host "AVISO: $f tiene $currentLines lineas; $([Math]::Abs($diff)) menos que el ultimo commit ($committedLines). Revisa que no se haya truncado." -ForegroundColor Yellow
        } else {
            Write-Host "OK: $f -> $currentLines lineas (ultimo commit: $committedLines)" -ForegroundColor Green
        }
    }
}

Write-Host ""
if ($ok) {
    Write-Host "TODO CORRECTO - listo para commit/push" -ForegroundColor Green
} else {
    Write-Host "HAY PROBLEMAS - revisa antes de hacer commit" -ForegroundColor Red
}
