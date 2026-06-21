#!/bin/bash

# Exit immediately on error
set -e

print_yellow() {
    printf "\033[1;33m%s\033[0m\n" "### $1"
}

print_red() {
    printf "\033[1;31m%s\033[0m\n" "### $1"
}

# Source Env
source ".env"

# Global variables
G_BUILD_REPOSITORY="oct-fe-build"
G_CURRENT_LOGLINES_FOLDER=$(pwd)
G_PACKAGE_JSON="./package.json"
G_CONFIG="./scripts/build.config.json"
G_BUILD_FOLDER=$BUILD_FOLDER
G_BUILD_ENV=""

# Read env argument
for arg in "$@"; do
    case $arg in
        env=*)
        G_BUILD_ENV="${arg#*=}"
        ;;
    esac
done

[[ ! "$G_BUILD_ENV" =~ ^(dev|prod)$ ]] && {
    print_red "ERROR - env must be dev|prod"
    exit 1
}

# Version
G_VERSION=$(jq -r '.version' "$G_PACKAGE_JSON")
print_yellow "Version: $G_VERSION"
print_yellow "Build environment: $G_BUILD_ENV"

# API URL check
if [ -z "$API_URL" ]; then
    print_red "FAILED - API URL is empty"
    exit 1
fi

# Build version file
G_BUILD_VERSION_FILE="./public/build-version.json"
current_date=$(date +"%d-%m-%Y %T")

print_yellow "Creating build-version.json"
cat <<EOF > "$G_BUILD_VERSION_FILE"
{
  "lastBuild": "$current_date",
  "version": "$G_VERSION"
}
EOF

echo "------------------------------------------------"

# Branch selection
BRANCH_KEY="${G_BUILD_ENV}_branch"
BRANCH=$(jq -r --arg key "$BRANCH_KEY" '.[$key]' "$G_CONFIG")
print_yellow "Build branch: $BRANCH"

# Validate build repo
cd "$G_BUILD_FOLDER"

ORIGIN_URL=$(git config --get remote.origin.url)
if [[ $ORIGIN_URL != *$G_BUILD_REPOSITORY* ]]; then
    print_red "Build folder is not $G_BUILD_REPOSITORY"
    exit 1
fi

print_yellow "Build folder confirmed"

# Git operations
print_yellow "Git command running (1/3)"
git stash save "Auto-stash before switching branch"
git checkout "$BRANCH"

print_yellow "Removing old static files"
rm -rf ./static

# Build React app
cd "$G_CURRENT_LOGLINES_FOLDER/$G_CLIENT_FOLDER"
print_yellow "Running react-app-rewired build"
react-app-rewired build

# Sync build output (PROTECTED)
print_yellow "Syncing build output to build repo (protecting .dockerignore)"

rsync -av --delete \
  --exclude='.dockerignore' \
  --exclude='.git' \
  --exclude='azure-pipelines.yml' \
  --exclude='README.md' \
  --exclude='Dockerfile.windows' \
  ./build/ "$G_BUILD_FOLDER/"

# SAFETY CHECK (this is critical)
if [ ! -f "$G_BUILD_FOLDER/.dockerignore" ]; then
    print_red "ERROR: .dockerignore is missing. Aborting commit."
    exit 1
fi

cd "$G_BUILD_FOLDER"

# Commit & push
print_yellow "Git command running (3/3)"
git_user_name=$(git config user.name)
commit_message="Build $G_CLIENT (v$G_VERSION) at $current_date by $git_user_name"

print_yellow "Committing changes"
git add .
git commit -m "$commit_message"

print_yellow "Pushing changes to $BRANCH"
git push origin "$BRANCH"

print_yellow "Script execution complete"