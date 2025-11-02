# ECE University Website - Quick Kill Script
# Use this to quickly kill all Node processes without starting

Write-Host "Killing all Node.js processes..." -ForegroundColor Red

try {
    $nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue
    if ($nodeProcesses) {
        $nodeProcesses | Stop-Process -Force
        Write-Host "All Node processes killed" -ForegroundColor Green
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
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host "Cleaning development ports..." -ForegroundColor Yellow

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
                    Write-Host "  Port $port cleared" -ForegroundColor Gray
                }
            }
        }
    } catch {
        # Silently continue
    }
}

Write-Host "All development processes killed and ports cleared!" -ForegroundColor Green