#!/bin/bash

# Set the script to exit immediately if any command exits with a non-zero status
set -e

# Function to print text in yellow color
print_yellow() {
    printf "\033[1;33m%s\033[0m\n" "### $1"
}

# Function to print text in red color
print_red() {
    printf "\033[1;31m%s\033[0m\n" "### $1"
}

# Source Env
source ".env"

# Global framework variable
G_BUILD_REPOSITORY="oct-fe-build"
G_CURRENT_LOGLINES_FOLDER=$(pwd) 
G_PACKAGE_JSON="./package.json"
G_CONFIG="./scripts/build.config.json" 
G_VERSION=""   
G_BUILD_FOLDER=$BUILD_FOLDER 
 
# Project variable from their env 
G_PACKAGE_CONFIG_FILE=""
G_API_URL=""  
G_BRANCH="" 

 
FOLDER_KEY="folder"
G_BUILD_VERSION_FILE="./public/build-version.json"
G_CONFIG_FILE="./public/config.json"
G_VERSION=$(jq -r '.version' "$G_PACKAGE_JSON")

print_yellow "version: $G_VERSION"   
 

# Check if API_URL is empty
if [ -z "$API_URL" ]; then
    print_red "FAILED - API URL is empty"
    exit 1
fi
print_yellow "API URL: $G_API_URL"  
G_API_URL=$API_URL
G_API_URL_SECONDARY=$API_URL_SECONDARY

# Client Version 
G_VERSION=$(jq -r '.version' "$G_PACKAGE_JSON")
print_yellow "VERSION: $G_VERSION"  
 
# Create build-version.json file
print_yellow "Creating build-version.json" 
current_date=$(date +"%d-%m-%Y %T")
echo "{" > $G_BUILD_VERSION_FILE
echo "  \"lastBuild\": \"$current_date\"," >> $G_BUILD_VERSION_FILE
echo "  \"version\": \"$G_VERSION\"" >> $G_BUILD_VERSION_FILE 
echo "}" >> $G_BUILD_VERSION_FILE 
 


# Create config.json file
print_yellow "Creating config.json"
current_date=$(date +"%d-%m-%Y %T")
echo "{" > $G_CONFIG_FILE
echo "  \"apiUrl\": \"$G_API_URL\"," >> $G_CONFIG_FILE
echo "  \"apiUrlSecondary\": \"$G_API_URL_SECONDARY\"" >> $G_CONFIG_FILE  
echo "}" >> $G_CONFIG_FILE


print_yellow "Running react-app-rewired start"
react-app-rewired start