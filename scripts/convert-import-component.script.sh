#!/bin/bash

TARGET_DIR="./src" # Ganti sesuai folder project

find "$TARGET_DIR" -type f \( -name "*.ts" -o -name "*.tsx" \) | while read -r file; do
  sed -E -i '' \
    "s|import ([A-Za-z0-9_]+) from '@components/[^']+'|import { \1 } from 'loglines-component'|g" \
    "$file"
done

echo "✅ Selesai update default imports. part 1"

#!/bin/bash

TARGET_DIR="./src" # Ganti sesuai folder project

find "$TARGET_DIR" -type f \( -name "*.ts" -o -name "*.tsx" \) | while read -r file; do
  sed -E -i '' \
    "s|import \{ ([A-Za-z0-9_]+) \} from '@components/[^']+'|import { \1 } from 'loglines-component'|g" \
    "$file"
done

echo "✅ Selesai update named imports. part 2"
