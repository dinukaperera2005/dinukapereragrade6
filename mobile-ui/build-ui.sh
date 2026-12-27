#!/bin/sh
# Run from this directory. The website serves the checked-in static output.
# React Bits by David Haz, https://reactbits.dev
# Upstream 7b3b7c299dcb84a213443be19245cbdf9df617a4. Dock adapted for bilingual labels and current page.
set -eu
npm install --no-save --no-package-lock react@19.3.1 react-dom@19.3.1 esbuild@0.28.2
node_modules/.bin/esbuild ui.jsx --bundle --minify --jsx=automatic --target=es2020 --legal-comments=inline --outfile=../Grade6_Source/js/trail-ui.js
