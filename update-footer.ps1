$file = "index.html"
$date = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$formattedText = @"
<span id="InsertDateHere">$date</span>
"@

$content = Get-Content $file -Raw
$content = [regex]::Replace($content, '<span id="InsertDateHere">[\s\S]*?</span>', $formattedText)

Set-Content $file $content -NoNewline
Write-Host "Footer updated!"