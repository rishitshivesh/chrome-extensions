#!/bin/bash
EXT_NAME=$1
DISPLAY_NAME=$2
DESCRIPTION=$3
PERMISSIONS=$4
HOST_PERMS=$5

mkdir -p "apps/$EXT_NAME"/{src,public/icons}

# package.json
cat > "apps/$EXT_NAME/package.json" << EOF
{
  "name": "$EXT_NAME",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build:extension": "tsx build.ts",
    "package:extension": "tsx build.ts && cd dist && zip -r ../$EXT_NAME.zip .",
    "lint": "eslint src --max-warnings 0",
    "check-types": "tsc --noEmit"
  },
  "dependencies": {
    "@repo/chrome-extension-utils": "workspace:*"
  },
  "devDependencies": {
    "@repo/eslint-config": "*",
    "@repo/typescript-config": "*",
    "@types/chrome": "^0.0.276",
    "esbuild": "^0.24.0",
    "eslint": "^9.39.1",
    "tsx": "^4.19.2",
    "typescript": "5.9.2"
  }
}
EOF

# tsconfig.json
cat > "apps/$EXT_NAME/tsconfig.json" << EOF
{
  "extends": "@repo/typescript-config/base.json",
  "compilerOptions": {
    "types": ["chrome"],
    "lib": ["ES2020", "DOM"],
    "jsx": "react-jsx",
    "jsxImportSource": "react"
  },
  "include": ["src/**/*", "build.ts"],
  "exclude": ["node_modules", "dist"]
}
EOF

# popup.html
cat > "apps/$EXT_NAME/public/popup.html" << EOF
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>$DISPLAY_NAME</title>
  <style>
    body { margin: 0; padding: 0; min-width: 300px; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script src="popup.js"></script>
</body>
</html>
EOF

echo "Created $EXT_NAME"
