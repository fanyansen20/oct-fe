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
G_BUILD_ENV=""
 

# Project variable from their env 
G_PACKAGE_CONFIG_FILE=""
G_API_URL=""  
G_BRANCH="" 


# Get Client
for arg in "$@"; do   
    case $arg in
        env=*)
        G_BUILD_ENV="${arg#*=}"
        shift
        ;;
        *)
        ;;
    esac
done
 
 

[[ ! "$G_BUILD_ENV" =~ ^(dev|prod)$ ]] && {
    print_red "ERROR - env must be dev|prod"
    exit 1
}

FOLDER_KEY="folder"   
G_BUILD_VERSION_FILE="./public/build-version.json"
G_CONFIG_FILE="./public/config.json"
G_VERSION=$(jq -r '.version' "$G_PACKAGE_JSON")

print_yellow "version: $G_VERSION"  
print_yellow "build enviroment: $G_BUILD_ENV"
 


# Check if API_URL is empty
if [ -z "$API_URL" ]; then
    print_red "FAILED - API URL is empty"
    exit 1
fi
print_yellow "API URL: $G_API_URL"  
G_API_URL=$API_URL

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

# Building -------------------------------------------
# 1. go to build folder
# 2. check build folder is git repository
# 3. checkout
# 4. remove static
# 5. git branch | grep -v "\*" | xargs git branch -d
# 6. git gc --prune=now --aggressive
# 7. go back to loglines folder
# 8. build
# 9. copy file
# 10. commit
# 11. push
echo "------------------------------------------------"

BRANCH_KEY="${G_BUILD_ENV}_branch"
BRANCH=$(jq -r --arg key "$BRANCH_KEY" '.[$key]' "$G_CONFIG")
print_yellow "Build branch: $BRANCH"
print_yellow $G_BUILD_FOLDER
if [ -d "$G_BUILD_FOLDER/.git" ]; then
    # Pindah ke folder target
    cd "$G_BUILD_FOLDER"
    
    # Ambil origin URL dari repo Git
    ORIGIN_URL=$(git config --get remote.origin.url)

    # Cek apakah URL repository mengandung 'Logistical-FE-Build'
    if [[ $ORIGIN_URL == *$G_BUILD_REPOSITORY* ]]; then
        print_yellow "Build Folder Confirmed"
    else
        print_red "Build folder it's not from `$G_BUILD_REPOSITORY` repository"
        exit 1
    fi
else
    print_red "Folder $G_BUILD_FOLDER Not a Git Repository"
    exit 1
fi


# Stash all uncommitted changes
print_yellow "Git command running (1/3): "
git stash save "Auto-stash before switching branch"

# Check if the stash was successful
if [ $? -eq 0 ]; then

    # Switch to the destination branch
    git checkout "$BRANCH" 

    # Check if switching to the branch was successful
    if [ $? -eq 0 ]; then
        print_yellow "Successfully switched to branch $BRANCH."
    else
        print_red "Failed to switch to branch $BRANCH."
        exit 1
    fi
else
    print_red "Failed to switch to branch $BRANCH."
    exit 1
fi

print_yellow "Removing static: In Progress"
rm -rf ./static
print_yellow "Removing static: Done"


print_yellow "Git command running (2/3): "
print_yellow "Remove all local branches except the current one"
# git branch | grep -v "\*" | xargs git branch -d

if [ -n "$branches" ]; then
    echo "$branches" | xargs git branch -d
else
    print_yellow "No other branches to delete."
fi

# Check if the branch deletion was successful
if [ $? -eq 0 ]; then
    echo "Other Branches successfully deleted."
else
    print_red "Failed to delete other branches."
    exit 1
fi

# need futher discussion, this command only work in local
# print_yellow "Run git garbage collection and pruning"
# git gc --prune=now --aggressive

# # Check if garbage collection was successful
# if [ $? -eq 0 ]; then
#     echo "Git garbage collection completed successfully."
# else
#     print_red "Git garbage collection failed."
#     exit 1
# fi

# Run react-app-rewired build 
cd "$G_CURRENT_LOGLINES_FOLDER/$G_CLIENT_FOLDER"
print_yellow "$G_CURRENT_LOGLINES_FOLDER/$G_CLIENT_FOLDER"

print_yellow "Running react-app-rewired build"
react-app-rewired build

# Copy build folder contents to buildRepo directory
print_yellow "Copying build files to $G_BUILD_FOLDER"
if [ -d "$G_BUILD_FOLDER" ]; then
    print_yellow "Target build directory exists: $G_BUILD_FOLDER"
else
    print_red "Target build directory does not exist: $G_BUILD_FOLDER"
    exit 1
fi

if ! cp -R ./build/* "$G_BUILD_FOLDER"; then
    print_red "FAILED - Failed to copy build files to BUILD_DIRECTORY"
    exit 1
fi

cd "$G_BUILD_FOLDER"

print_yellow "Git command running (3/3): "
git_user_name=$(git config user.name) 
commit_message="Build $G_CLIENT (v$G_VERSION) at $current_date by $git_user_name" 

# Commit changes to git
print_yellow "Committing changes"
if ! git add .; then
    print_red "FAILED - Failed to add files to git"
    exit 1
fi

if ! git commit -m "$commit_message"; then
    print_red "FAILED - Failed to commit changes"
    exit 1
fi


# Push changes to git
print_yellow "Pushing changes to $BRANCH"
if ! git push origin $BRANCH; then
    print_red "FAILED - Failed to push changes to remote repository"
    exit 1
fi

print_yellow "Script execution complete"