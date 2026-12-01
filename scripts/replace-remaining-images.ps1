$root = "$PSScriptRoot\..\src"

# Mapping: Pexels ID -> existing local image
$replacements = @{
  "1181467" = "/images/blog/developer-laptop.jpg"
  "3861969" = "/images/blog/code-screen.jpg"
  "17483848" = "/images/blog/ai-tech.jpg"
  "17483874" = "/images/blog/developer-coding.jpg"
  "8386434" = "/images/blog/developer-focus.jpg"
  "17483868" = "/images/blog/coding-dark.jpg"
  "3184292" = "/images/blog/team-meeting.jpg"
  "1181671" = "/images/avatar-ahmed.jpg"
  "3182746" = "/images/blog/team-collaboration.jpg"
  "3184339" = "/images/blog/business-meeting.jpg"
  "3184360" = "/images/blog/office-work.jpg"
  "3184611" = "/images/testimonial-david.jpg"
  "3184291" = "/images/testimonial-sarah.jpg"
  "3184296" = "/images/testimonial-anna.jpg"
  "196644" = "/images/blog/developer-work.jpg"
}

$files = Get-ChildItem -Path $root -Recurse -Include "*.astro","*.ts","*.tsx","*.js","*.jsx"

foreach ($file in $files) {
  $content = Get-Content $file.FullName -Raw -Encoding UTF8
  $originalContent = $content
  $changed = $false

  foreach ($key in $replacements.Keys) {
    $pattern = 'https://(?:images\.)?pexels\.com/photos/' + $key + '/(?:[^"\s]+)'
    if ($content -match $pattern) {
      $content = [regex]::Replace($content, $pattern, $replacements[$key])
      $changed = $true
    }
  }

  if ($changed) {
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8 -NoNewline
    Write-Host "Updated: $($file.Name)"
  }
}

# Special replace for Features.astro
$featuresFile = "$root\components\Features.astro"
if (Test-Path $featuresFile) {
  $content = Get-Content $featuresFile -Raw -Encoding UTF8
  $pattern = '`https://images.pexels.com/photos/\$\{\[3184611, 3184291, 3184296, 3184339, 3184360\]\[i\]\}/pexels-photo-\$\{\[3184611, 3184291, 3184296, 3184339, 3184360\]\[i\]\}\.jpeg\?auto=compress&cs=tinysrgb&w=100`'
  $replacement = '`/${["images/testimonial-david.jpg", "images/testimonial-sarah.jpg", "images/testimonial-anna.jpg", "images/blog/business-meeting.jpg", "images/blog/office-work.jpg"][i]}`'
  if ($content -match $pattern) {
      $content = [regex]::Replace($content, $pattern, $replacement)
      Set-Content -Path $featuresFile -Value $content -Encoding UTF8 -NoNewline
      Write-Host "Updated Special: Features.astro"
  }
}
