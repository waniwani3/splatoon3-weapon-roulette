$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8000/")
$listener.Start()
Write-Host "Listening on http://localhost:8000/"
try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/") { $urlPath = "/index.html" }
        
        # Decode URL path (in case of encoded characters like Japanese in weapon names/images)
        $urlPathDecoded = [System.Web.HttpUtility]::UrlDecode($urlPath)
        # Fallback if Web.HttpUtility is not loaded
        if (-not $urlPathDecoded) {
            $urlPathDecoded = [System.Uri]::UnescapeDataString($urlPath)
        }

        # Normalize path
        $cleanPath = $urlPathDecoded.Replace("/", "\").TrimStart("\")
        $localFile = [System.IO.Path]::Combine("c:\Projects\スプラトゥーン3武器ルーレット", $cleanPath)
        
        if (Test-Path $localFile -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($localFile)
            
            # Set Content-Type
            if ($localFile.EndsWith(".html")) { $response.ContentType = "text/html; charset=utf-8" }
            elseif ($localFile.EndsWith(".js")) { $response.ContentType = "application/javascript; charset=utf-8" }
            elseif ($localFile.EndsWith(".css")) { $response.ContentType = "text/css; charset=utf-8" }
            elseif ($localFile.EndsWith(".png")) { $response.ContentType = "image/png" }
            
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $msg = [System.Text.Encoding]::UTF8.GetBytes("Not Found: $urlPathDecoded")
            $response.ContentLength64 = $msg.Length
            $response.OutputStream.Write($msg, 0, $msg.Length)
        }
        $response.Close()
    }
} finally {
    $listener.Stop()
}
