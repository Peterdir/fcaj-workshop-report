$ErrorActionPreference = 'Stop'
$reportPath = Split-Path -Parent $PSScriptRoot
$localHugoPath = Join-Path $reportPath '.tools/hugo/hugo.exe'
if (Test-Path -LiteralPath $localHugoPath) {
    $hugoPath = $localHugoPath
} else {
    $hugoCommand = Get-Command hugo -ErrorAction SilentlyContinue
    if (-not $hugoCommand) { throw 'Install Hugo 0.134.3 extended; see README.md.' }
    $hugoPath = $hugoCommand.Source
}
Push-Location -LiteralPath $reportPath
try {
    node scripts/check-report.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Report source validation failed.' }
    & $hugoPath server --buildDrafts --bind 127.0.0.1
} finally {
    Pop-Location
}
