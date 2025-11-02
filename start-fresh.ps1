# ECE University Website - Fresh Start Script
# PowerShell version for better process management

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   ECE University Website - Fresh Start" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Killing any existing Node.js processes..." -ForegroundColor Yellow
try {
    Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
    Get-Process -Name "npm" -ErrorAction SilentlyContinue | Stop-Process -Force
    Get-Process -Name "npx" -ErrorAction SilentlyContinue | Stop-Process -Force
    Write-Host "Node processes terminated" -ForegroundColor Green
} catch {
    Write-Host "No Node processes found to kill" -ForegroundColor Blue
}
}

Write-Host ""
Write-Host "🧹 Cleaning up development ports (3000-3010)..." -ForegroundColor Yellow

# Function to kill process on specific port
function Kill-ProcessOnPort {
    param($Port)
    try {
        $netstat = netstat -ano | Select-String ":$Port "
        if ($netstat) {
            $processIds = $netstat | ForEach-Object { 
                ($_ -split '\s+')[-1] 
            } | Sort-Object -Unique
            
            foreach ($processId in $processIds) {
                if ($processId -and $processId -ne "0") {
                    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
                    Write-Host "  → Killed process $processId on port $Port" -ForegroundColor Gray
                }
            }
        }
    } catch {
        # Silently continue if port is not in use
    }
}

# Clean common development ports
3000..3010 | ForEach-Object { Kill-ProcessOnPort $_ }

Write-Host "✅ Ports cleaned" -ForegroundColor Green
Write-Host ""

# Wait a moment for cleanup
Start-Sleep -Seconds 2

Write-Host "🚀 Starting development server..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Start the development server
npm run dev