# ECE University Website - Fresh Start Script
# PowerShell version for better process management

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   ECE University Website - Fresh Start" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Killing any existing Node.js processes..." -ForegroundColor Yellow
try {
    $nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue
    if ($nodeProcesses) {
        $nodeProcesses | Stop-Process -Force
        Write-Host "Node processes terminated" -ForegroundColor Green
    } else {
        Write-Host "No Node processes found" -ForegroundColor Blue
    }
    
    $npmProcesses = Get-Process -Name "npm" -ErrorAction SilentlyContinue
    if ($npmProcesses) {
        $npmProcesses | Stop-Process -Force
    }
    
    $npxProcesses = Get-Process -Name "npx" -ErrorAction SilentlyContinue  
    if ($npxProcesses) {
        $npxProcesses | Stop-Process -Force
    }
} catch {
    Write-Host "Error killing processes: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "Cleaning up development ports (3000-3010)..." -ForegroundColor Yellow

# Clean ports 3000-3010
for ($port = 3000; $port -le 3010; $port++) {
    try {
        $connections = netstat -ano | Select-String ":$port "
        if ($connections) {
            foreach ($connection in $connections) {
                $parts = $connection -split '\s+'
                $processId = $parts[-1]
                if ($processId -and $processId -ne "0") {
                    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
                    Write-Host "  Cleared port $port (PID: $processId)" -ForegroundColor Gray
                }
            }
        }
    } catch {
        # Silently continue if port is not in use
    }
}

Write-Host "Ports cleaned" -ForegroundColor Green
Write-Host ""

# Wait a moment for cleanup
Start-Sleep -Seconds 2

Write-Host "Starting development server..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Start the development server
npm run dev