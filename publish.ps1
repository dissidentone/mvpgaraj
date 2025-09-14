# === MVP Garaj - Tek Tık Yayınlama (main'e) ===
# Kök klasörde çalışır.
param([switch]$SkipBuild)

$ErrorActionPreference = 'Stop'
function say($msg,$color='Gray'){ Write-Host $msg -ForegroundColor $color }

Set-Location -Path $PSScriptRoot

# 0) Git var mı?
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  say "[HATA] Git bulunamadı. git-scm.com/download/win" 'Red'; exit 1
}

# 1) Aktif branch
$branch = (git rev-parse --abbrev-ref HEAD).Trim()
if ($branch -ne 'main') {
  say "[BİLGİ] Şu an branch: $branch" 'Yellow'
  $ans = Read-Host "main'e geçmek ister misin? (y/n)"
  if ($ans -match '^(y|Y)') { git checkout main; $branch = 'main' }
}

# 2) Günceli çek
say "[PULL] origin/$branch çekiliyor..." 'Cyan'
git pull --rebase origin $branch

# 3) Değişiklik var mı?
$changed = git status --porcelain
if (-not $changed) { say "[OK] Değişiklik yok, çıkıyorum." 'Green'; exit 0 }

# 4) (Opsiyonel) Build testi
if (-not $SkipBuild) {
  if (Test-Path package.json) {
    say "[BUILD] npm run build (kontrol amaçlı)..." 'Cyan'
    npm run build
  }
}

# 5) Commit mesajı
$msg = Read-Host "Commit mesajı (boş: otomatik)"
if ([string]::IsNullOrWhiteSpace($msg)) {
  $msg = "auto: deploy $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

# 6) Add / Commit / Push
git add .
git commit -m "$msg"
say "[PUSH] origin/$branch" 'Cyan'
git push -u origin $branch

say "[BİTTİ] Gönderildi. Vercel otomatik deploy alacak." 'Green'
