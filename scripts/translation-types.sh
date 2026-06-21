#!/bin/bash
set -e

# Function to print text in yellow color
print_yellow() {
    printf "\033[1;33m%s\033[0m\n" "### $1"
}

# Path to the JSON file
json_path="./public/locales/en/translation.json"

# Path to the TypeScript definitions file
ts_def_path="./src/types/translation-code.ts"

# Output the starting message
print_yellow "generating translation code types . . ." 

# Extract keys from JSON using jq and format into TypeScript type

# Extract keys from JSON using jq and format into TypeScript type
keys=$(jq -r '
    paths as $p 
    | getpath($p) 
    | select(type == "string") 
    | $p 
    | map(tostring) 
    | join(".")
' "$json_path" | awk '{ print "| \"" $0 "\"" }')
 
# Prepare the TypeScript type definition
output="export type TranslationCode = $keys;"

# Diagnostic: Echo the output for verification
print_yellow "Generated TypeScript type definition:"
echo "$output"
echo

# Inject the output into the TypeScript definitions file
echo "$output" > "$ts_def_path"

# Output the finishing message
print_yellow "Interface script finished"
