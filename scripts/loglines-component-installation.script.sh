#!/bin/bash

# Load environment variables from .env if exists
if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
fi

# function
print_yellow() {
  printf "\033[1;33m%s\033[0m\n" "### $1"
}

print_red() {
  printf "\033[1;31m%s\033[0m\n" "### $1"
}

print_green() {
  printf "\033[1;32m%s\033[0m\n" "### $1"
}


# Config 

OWNER="Onebyone-2024"
REPO="loglines-component"
PACKAGE_NAME="loglines-component"
PACKAGE_JSON="package.json"
 

# Validate GITHUB_TOKEN
if [ -z "$GITHUB_TOKEN" ]; then
  print_red "❌ GITHUB_TOKEN is not defined." 
  exit 1
fi

response=$(mktemp)
HTTP_CODE=$(curl -s -o "$response" -w "%{http_code}" \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  "https://api.github.com/repos/$OWNER/$REPO/tags")

# Check status code
if [ "$HTTP_CODE" != "200" ]; then
  print_red "❌ Failed to fetch tags from GitHub API (HTTP $HTTP_CODE)"
  print_red "Response:"
  cat "$response"
  rm "$response"
  exit 1
fi

# Extract latest release tag
LATEST_TAG=$(jq -r '.[].name' < "$response" |
  grep '^release-' |
  sort -Vr |
  head -n1)

rm "$response" # cleanup

echo "----------------------------"
print_yellow "✅ Latest Release: $LATEST_TAG"
echo "----------------------------"

if [ -z "$LATEST_TAG" ]; then
  print_red "❌ No release tags found (format: release-<number>)"
  exit 1
fi

# Compose full tag 
RESOURCE="github:$OWNER/$REPO#$LATEST_TAG"
npm install "$RESOURCE" --legacy-peer-deps --no-audit --no-fund  --verbose

# Update package.json dependency
print_yellow "📝 Updating $PACKAGE_JSON"
jq --arg version "$RESOURCE" \
   --arg name "$PACKAGE_NAME" \
   '.dependencies[$name] = $version' \
   "$PACKAGE_JSON" > "$PACKAGE_JSON.tmp" && mv "$PACKAGE_JSON.tmp" "$PACKAGE_JSON"

print_green "✅ Done upgrading $PACKAGE_NAME to $LATEST_TAG"
