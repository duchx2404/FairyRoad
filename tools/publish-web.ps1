param([string]$Remote = 'origin', [string]$Message = '')
# Day rieng dist/ len nhanh gh-pages (GitHub Pages) bang index tam, khong dung toi nhanh main hay thu muc lam viec.
# Loi nhan tu sinh: "Publish TienLo 2 browser build (main <hash>): <tieu de commit main>", than liet ke cac commit main
# tu lan dang truoc; co thay doi chua commit thi ghi ro. -Message de tu dat loi nhan.
# File nay chi dung chu khong dau: PowerShell 5.1 doc .ps1 khong BOM theo bang ma ANSI. Tieng Viet lay tu git bang UTF-8.
$ErrorActionPreference = 'Stop'
$repoPath = Split-Path -Parent $PSScriptRoot
$distPath = Join-Path $repoPath 'dist'
if (!(Test-Path -LiteralPath (Join-Path $distPath 'index.html'))) { throw 'Run npm run build first.' }
$gitPath = Join-Path $repoPath '.git'
$taskIndex = Join-Path ([IO.Path]::GetTempPath()) ('fairyroad-pages-' + [guid]::NewGuid().ToString('N'))
$msgFile = "$taskIndex.msg"
$previousIndex = $env:GIT_INDEX_FILE
$previousEncoding = [Console]::OutputEncoding
$utf8 = New-Object System.Text.UTF8Encoding $false
function GitChecked {
  param([Parameter(ValueFromRemainingArguments=$true)][string[]]$GitArgs)
  $result = & git @GitArgs
  if ($LASTEXITCODE -ne 0) { throw "git failed: $($GitArgs[0])" }
  return $result
}
try {
  # Doc dau ra cua git bang UTF-8 (tieu de commit tieng Viet).
  [Console]::OutputEncoding = $utf8
  $remoteHead = GitChecked -C $repoPath ls-remote --heads $Remote gh-pages
  $parentArgs = @()
  $prevMain = $null
  if ($remoteHead) {
    GitChecked -C $repoPath fetch $Remote gh-pages | Out-Null
    $parent = GitChecked -C $repoPath rev-parse FETCH_HEAD
    $parentArgs = @('-p', $parent)
    # Lan dang truoc ghi "(main <hash>)" trong loi nhan: lay ra de liet ke cac commit moi tu do.
    $prevSubject = GitChecked -C $repoPath log -1 --format=%s $parent
    if ("$prevSubject" -match '\(main ([0-9a-f]{7,40})\)') { $prevMain = $Matches[1] }
  }
  if (-not $Message) {
    $head = "$(GitChecked -C $repoPath log -1 --format=%h%x09%s HEAD)"
    $hash, $subject = $head -split "`t", 2
    $lines = @("Publish TienLo 2 browser build (main ${hash}): $subject")
    if ($prevMain) {
      # Hash cu khong con trong lich su main (vd rebase) thi bo qua phan liet ke. Stderr cua git o day khong duoc lam dung script.
      $isAncestor = $false
      $ErrorActionPreference = 'Continue'
      try { & git -C $repoPath merge-base --is-ancestor $prevMain HEAD 2>$null | Out-Null; $isAncestor = ($LASTEXITCODE -eq 0) } catch { $isAncestor = $false }
      $ErrorActionPreference = 'Stop'
      if ($isAncestor) {
        $news = @(GitChecked -C $repoPath log --format='- %h %s' "$prevMain..HEAD")
        if ($news.Count -gt 1) {
          $lines += ''
          $lines += "Commit main tu lan dang truoc (main ${prevMain}):"
          $lines += $news | Select-Object -First 30
          if ($news.Count -gt 30) { $lines += "- ... va $($news.Count - 30) commit nua" }
        }
      }
    }
    $dirty = GitChecked -C $repoPath status --porcelain
    if ($dirty) { $lines += ''; $lines += 'Kem thay doi chua commit o nhanh main.' }
    $Message = $lines -join "`n"
  }
  [IO.File]::WriteAllText($msgFile, $Message + "`n", $utf8)
  $env:GIT_INDEX_FILE = $taskIndex
  GitChecked --git-dir=$gitPath read-tree --empty | Out-Null
  Set-Content -LiteralPath (Join-Path $distPath '.nojekyll') -Value '' -NoNewline
  GitChecked -C $distPath --git-dir=$gitPath --work-tree=$distPath add --all --force . | Out-Null
  $tree = GitChecked --git-dir=$gitPath write-tree
  $commit = GitChecked --git-dir=$gitPath commit-tree $tree @parentArgs -F $msgFile
  GitChecked -C $repoPath push $Remote "${commit}:refs/heads/gh-pages"
  Write-Output "Published build commit: $commit"
  Write-Output $Message
} finally {
  $env:GIT_INDEX_FILE = $previousIndex
  [Console]::OutputEncoding = $previousEncoding
  if (Test-Path -LiteralPath $taskIndex) { Remove-Item -LiteralPath $taskIndex }
  if (Test-Path -LiteralPath $msgFile) { Remove-Item -LiteralPath $msgFile }
}
