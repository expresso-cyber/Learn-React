#!/bin/bash

# Exit immediately if a command exits with a non-zero status
set -e

echo "1. Installing Tailwind CSS and Vite plugin..."
npm install tailwindcss @tailwindcss/vite

echo "2. Updating vite.config.js..."
# Determine config filename (.js or .ts)
CONFIG_FILE="vite.config.js"
if [ -f "vite.config.ts" ]; then
  CONFIG_FILE="vite.config.ts"
fi

if [ -f "$CONFIG_FILE" ]; then
  # Use Node to safely inject the import and plugin into existing config
  node -e '
    const fs = require("fs");
    const file = "'"$CONFIG_FILE"'";
    let content = fs.readFileSync(file, "utf8");

    // 1. Add import statement if not present
    if (!content.includes("@tailwindcss/vite")) {
      content = "import tailwindcss from '\''@tailwindcss/vite'\'';\n" + content;
    }

    // 2. Add tailwindcss() to plugins array if not present
    if (!content.includes("tailwindcss()")) {
      content = content.replace(/plugins:\s*\[/, "plugins: [\n    tailwindcss(),");
    }

    fs.writeFileSync(file, content);
  '
  echo "Updated $CONFIG_FILE successfully."
else
  # Create a fresh vite.config.js if none exists
  cat << 'EOF' > vite.config.js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
EOF
  echo "Created vite.config.js."
fi

echo "3. Importing Tailwind in CSS..."
CSS_FILE="src/index.css"

# Ensure src directory exists and create/prepend to index.css
mkdir -p src
if [ -f "$CSS_FILE" ]; then
  if ! grep -q '@import "tailwindcss";' "$CSS_FILE"; then
    # Prepend @import to the top of the existing CSS file
    printf '@import "tailwindcss";\n\n%s' "$(cat "$CSS_FILE")" > "$CSS_FILE"
  fi
else
  echo '@import "tailwindcss";' > "$CSS_FILE"
fi

echo "✅ Tailwind CSS setup complete!"
