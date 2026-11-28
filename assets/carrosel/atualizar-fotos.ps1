# Atualiza fotos.js com as fotos que estao nesta pasta.
# Mantem legenda/posicao/zoom das fotos que ja estavam na lista,
# remove as que foram apagadas e adiciona as novas no final.
$ErrorActionPreference = "Stop"
$pasta = $PSScriptRoot
$arq = Join-Path $pasta "fotos.js"
$utf8 = New-Object System.Text.UTF8Encoding($false)
$ext = @(".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif")
$fotos = Get-ChildItem -LiteralPath $pasta -File | Where-Object { $ext -contains $_.Extension.ToLower() } | Sort-Object Name

$texto = if (Test-Path $arq) { [IO.File]::ReadAllText($arq, $utf8) } else { "" }
$cab = ""; $linhas = @()
if ($texto -match '(?s)^(.*?window\.FOTOS\s*=\s*\[)(.*?)\];') {
  $cab = $Matches[1]
  $linhas = $Matches[2] -split "`r?`n" | Where-Object { $_ -match 'arquivo:\s*"([^"]+)"' }
} else { $cab = "window.FOTOS = [" }

$nomes = $fotos | ForEach-Object { $_.Name }
$manter = @(); $ja = @{}
foreach ($l in $linhas) {
  if ($l -match 'arquivo:\s*"([^"]+)"' -and ($nomes -contains $Matches[1])) { $manter += $l.TrimEnd(); $ja[$Matches[1]] = 1 }
}
$novas = 0
foreach ($f in $fotos) {
  if (-not $ja.ContainsKey($f.Name)) {
    $leg = ($f.BaseName -replace '[-_]+', ' ').Trim()
    if ($leg -notmatch '[A-Za-z]{3,}' -or $leg -match '\d{6,}') { $leg = "Trabalho da Mattias Barber Shop" }
    elseif ($leg.Length) { $leg = $leg.Substring(0,1).ToUpper() + $leg.Substring(1) }
    $manter += '  { arquivo: "' + $f.Name + '", legenda: "' + $leg + '", posicao: "center", zoom: 1 },'
    $novas++
  }
}
$saida = $cab + "`n" + ($manter -join "`n") + "`n];`n"
[IO.File]::WriteAllText($arq, $saida, $utf8)
Write-Host "Pronto! $($manter.Count) foto(s) no carrossel ($novas nova(s))."
