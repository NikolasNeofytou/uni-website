# ECE University Website - Quick Kill Script
# Use this to quickly kill all Node processes without starting

Write-Host "🛑 Killing all Node.js processes..." -ForegroundColor Red

try {
    Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
    Get-Process -Name "npm" -ErrorAction SilentlyContinue | Stop-Process -Force  
    Get-Process -Name "npx" -ErrorAction SilentlyContinue | Stop-Process -Force
    Write-Host "✅ All Node processes killed" -ForegroundColor Green
} catch {
    Write-Host "ℹ️  No Node processes found" -ForegroundColor Blue
}

Write-Host "🧹 Cleaning development ports..." -ForegroundColor Yellow

# Clean ports 3000-3010
3000..3010 | ForEach-Object {
    try {
        $netstat = netstat -ano | Select-String ":$_ "
        if ($netstat) {
            $processIds = $netstat | ForEach-Object { 
                ($_ -split '\s+')[-1] 
            } | Sort-Object -Unique
            
            foreach ($processId in $processIds) {
                if ($processId -and $processId -ne "0") {
                    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
                    Write-Host "  → Port $_ cleared" -ForegroundColor Gray
                }
            }
        }
    } catch {
        # Silently continue
    }
}

Write-Host "✅ All development processes killed and ports cleared!" -ForegroundColor Green