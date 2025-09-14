
# === MVP Garaj - Preview Branch ===
$ErrorActionPreference = 'Stop'
Set-Location -Path $PSScriptRoot
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Write-Host "Git yok" -ForegroundColor Red; exit 1 }

git pull --rebase origin main
$slug = Read-Host "Kısa başlık (örn: form-fix)"
if ([string]::IsNullOrWhiteSpace($slug)) { $slug = "preview" }
$ts = Get-Date -Format 'yyyyMMdd-HHmm'
$br = "preview/$slug-$ts"

git checkout -b $br
git add .
git commit -m "preview: $slug $ts" 2>$null
git push -u origin $br

Write-Host "[OK] Branch '$br' gönderildi. Vercel preview URL'i oluşacak." -ForegroundColor Green

# Vercel Deployments sayfasını otomatik aç (senin proje yolu)
start "https://vercel.com/pantedariks-projects/mvpgaraj/deployments"

Write-Host "`n[OK] Preview branch pushlandı. Vercel'de build durumunu izleyip 'Visit' ile aç." -ForegroundColor Green
pause
