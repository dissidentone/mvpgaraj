# === MVP Garaj - Preview Branch (sağlam sürüm) ===
$ErrorActionPreference = 'Stop'
Set-Location -Path $PSScriptRoot
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Write-Host "Git yok" -ForegroundColor Red; exit 1 }

# 1) main’i güncelle
git checkout main 2>$null
git pull --rebase origin main

# 2) branch adı al
$slug = Read-Host "Kısa başlık (örn: logo-favicon)"
if ([string]::IsNullOrWhiteSpace($slug)) { $slug = "preview" }
$ts = Get-Date -Format 'yyyyMMdd-HHmm'
$br = "preview/$slug-$ts"

# 3) yeni branch oluştur
git checkout -b $br

# 4) değişiklik var mı? yoksa boş commit at
$changed = git status --porcelain
if (-not $changed) {
  git commit --allow-empty -m "preview: $slug $ts"
} else {
  git add .
  git commit -m "preview: $slug $ts"
}

# 5) push ve upstream ata
git push -u origin $br

Write-Host "[OK] Gönderildi: $br" -ForegroundColor Green
Write-Host "Vercel Deployments'ta Preview build oluşacak." -ForegroundColor Green

# Vercel Deployments sayfasını otomatik aç (senin proje yolu)
start "https://vercel.com/pantedariks-projects/mvpgaraj/deployments"

Write-Host "`n[OK] Preview branch pushlandı. Vercel'de build durumunu izleyip 'Visit' ile aç." -ForegroundColor Green
pause
