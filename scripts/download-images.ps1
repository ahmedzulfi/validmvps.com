# Download all external Pexels images to local public/images directory

$imgDir = "$PSScriptRoot\..\public\images"
$blogDir = "$PSScriptRoot\..\public\images\blog"

# Ensure directories exist
New-Item -ItemType Directory -Force -Path $imgDir | Out-Null
New-Item -ItemType Directory -Force -Path $blogDir | Out-Null

$images = @(
  # Blog post cover images
  @{ url = "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\team-collaboration.jpg" },
  @{ url = "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\developer-laptop.jpg" },
  @{ url = "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\ai-tech.jpg" },
  @{ url = "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\code-screen.jpg" },
  @{ url = "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\security.jpg" },
  @{ url = "https://images.pexels.com/photos/3183158/pexels-photo-3183158.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\team-meeting.jpg" },
  @{ url = "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\business-meeting.jpg" },
  @{ url = "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\office-work.jpg" },
  @{ url = "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\developer-coding.jpg" },
  @{ url = "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\developer-focus.jpg" },
  @{ url = "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\coding-dark.jpg" },
  @{ url = "https://images.pexels.com/photos/3183191/pexels-photo-3183191.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\pricing-strategy.jpg" },
  @{ url = "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200"; file = "$blogDir\developer-work.jpg" },

  # Author avatar
  @{ url = "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=200"; file = "$imgDir\avatar-ahmed.jpg" },

  # Testimonial avatars
  @{ url = "https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg?auto=compress&cs=tinysrgb&w=200"; file = "$imgDir\testimonial-david.jpg" },
  @{ url = "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200"; file = "$imgDir\testimonial-sarah.jpg" },
  @{ url = "https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=200"; file = "$imgDir\testimonial-anna.jpg" }
)

$client = New-Object System.Net.WebClient
foreach ($img in $images) {
  if (!(Test-Path $img.file)) {
    Write-Host "Downloading: $($img.file)"
    try {
      $client.DownloadFile($img.url, $img.file)
      Write-Host "  OK" -ForegroundColor Green
    } catch {
      Write-Host "  FAILED: $_" -ForegroundColor Red
    }
  } else {
    Write-Host "Already exists: $($img.file)" -ForegroundColor Cyan
  }
}
$client.Dispose()
Write-Host "`nAll done!" -ForegroundColor Green
