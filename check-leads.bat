@echo off
REM ThermoGuard Solutions - Lead Management Script (Windows)
REM This script helps you view and manage leads from your D1 database

echo ThermoGuard Solutions - Lead Management
echo ========================================
echo.

echo What would you like to do?
echo 1. View recent leads (last 20)
echo 2. Count total leads
echo 3. View leads by service type
echo 4. View all (run all commands)
echo.

set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto view_leads
if "%choice%"=="2" goto count_leads
if "%choice%"=="3" goto leads_by_service
if "%choice%"=="4" goto view_all
goto invalid

:view_leads
echo Fetching recent leads...
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT id, name, phone, email, service_type, created_at FROM leads ORDER BY created_at DESC LIMIT 20"
goto end

:count_leads
echo Counting total leads...
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT COUNT(*) as total_leads FROM leads"
goto end

:leads_by_service
echo Leads grouped by service type...
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT service_type, COUNT(*) as count FROM leads GROUP BY service_type ORDER BY count DESC"
goto end

:view_all
echo Counting total leads...
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT COUNT(*) as total_leads FROM leads"
echo.
echo Leads grouped by service type...
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT service_type, COUNT(*) as count FROM leads GROUP BY service_type ORDER BY count DESC"
echo.
echo Fetching recent leads...
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT id, name, phone, email, service_type, created_at FROM leads ORDER BY created_at DESC LIMIT 20"
goto end

:invalid
echo Invalid choice. Please run the script again.
exit /b 1

:end
echo.
echo Done!
pause
