# Mass replace all Pexels URLs with local image paths across all .astro files

$root = "$PSScriptRoot\..\src"

# Mapping: Pexels URL fragment → local path
$replacements = @(
  # Cover images (post covers)
  @{ from = "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg"; to = "/images/blog/team-collaboration.jpg" },
  @{ from = "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg"; to = "/images/blog/developer-laptop.jpg" },
  @{ from = "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg"; to = "/images/blog/ai-tech.jpg" },
  @{ from = "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg"; to = "/images/blog/code-screen.jpg" },
  @{ from = "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg"; to = "/images/blog/security.jpg" },
  @{ from = "https://images.pexels.com/photos/3183158/pexels-photo-3183158.jpeg"; to = "/images/blog/team-meeting.jpg" },
  @{ from = "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"; to = "/images/blog/business-meeting.jpg" },
  @{ from = "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg"; to = "/images/blog/office-work.jpg" },
  @{ from = "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg"; to = "/images/blog/developer-coding.jpg" },
  @{ from = "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg"; to = "/images/blog/developer-focus.jpg" },
  @{ from = "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg"; to = "/images/blog/coding-dark.jpg" },
  @{ from = "https://images.pexels.com/photos/3183191/pexels-photo-3183191.jpeg"; to = "/images/blog/pricing-strategy.jpg" },
  @{ from = "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg"; to = "/images/blog/developer-work.jpg" },
  @{ from = "https://images.pexels.com/photos/3182811/pexels-photo-3182811.jpeg"; to = "/images/blog/team-collaboration.jpg" },

  # Author avatar (used everywhere as Ahmed's photo)
  @{ from = "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg"; to = "/images/avatar-ahmed.jpg" },

  # Testimonial avatars
  @{ from = "https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg"; to = "/images/testimonial-david.jpg" },
  @{ from = "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"; to = "/images/testimonial-sarah.jpg" },
  @{ from = "https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg"; to = "/images/testimonial-anna.jpg" }
)

$files = Get-ChildItem -Path $root -Recurse -Include "*.astro","*.ts","*.tsx","*.js","*.jsx"
$totalChanges = 0

foreach ($file in $files) {
  $content = Get-Content $file.FullName -Raw -Encoding UTF8
  $originalContent = $content
  $changed = $false

  foreach ($r in $replacements) {
    # Remove query params like ?auto=compress&cs=tinysrgb&w=150
    # Match the base URL with optional query string and quotes around it
    if ($content -match [regex]::Escape($r.from)) {
      # Replace the full URL (with any trailing query params) but stop before the closing quote
      $pattern = [regex]::Escape($r.from) + '[^"]*'
      $content = [regex]::Replace($content, $pattern, $r.to)
      $changed = $true
    }
  }

  if ($changed) {
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8 -NoNewline
    $totalChanges++
    Write-Host "Updated: $($file.Name)" -ForegroundColor Green
  }
}

Write-Host "`nTotal files updated: $totalChanges" -ForegroundColor Cyan
