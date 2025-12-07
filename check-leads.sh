#!/bin/bash

# ThermoGuard Solutions - Lead Management Script
# This script helps you view and manage leads from your D1 database

echo "ThermoGuard Solutions - Lead Management"
echo "========================================"
echo ""

# Function to view recent leads
view_leads() {
    echo "Fetching recent leads..."
    npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT id, name, phone, email, service_type, created_at FROM leads ORDER BY created_at DESC LIMIT 20"
}

# Function to count total leads
count_leads() {
    echo "Counting total leads..."
    npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT COUNT(*) as total_leads FROM leads"
}

# Function to view leads by service type
leads_by_service() {
    echo "Leads grouped by service type..."
    npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT service_type, COUNT(*) as count FROM leads GROUP BY service_type ORDER BY count DESC"
}

# Main menu
echo "What would you like to do?"
echo "1. View recent leads (last 20)"
echo "2. Count total leads"
echo "3. View leads by service type"
echo "4. View all (run all commands)"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        view_leads
        ;;
    2)
        count_leads
        ;;
    3)
        leads_by_service
        ;;
    4)
        count_leads
        echo ""
        leads_by_service
        echo ""
        view_leads
        ;;
    *)
        echo "Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "Done!"
