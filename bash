#!/usr/bin/env bash
set -euo pipefail

# Mga folder para sa malinis at tahimik na quarantine
CLEAN_DIR="clean"
QUARANTINE_DIR="quarantine"

mkdir -p "$CLEAN_DIR" "$QUARANTINE_DIR"

# Mga halimbawa ng toxic words at spam links (i-adjust ayon sa rules n'yo)
BLOCKED_WORDS=(
  "bobo"
  "tanga"
  "scam"
  "fake"
  "http://"
  "https://"
  "free money"
)

# Gamit: ./shield.sh "Magandang araw, available pa ba ang item na ito?"
INPUT_TEXT="${1:-}"

if [[ -z "$INPUT_TEXT" ]]; then
  echo "Gamit: $0 \"mensahe o comment na iche-check\""
  exit 1
fi

# I-convert sa lowercase para madaling i-match ang keywords
LOWER_TEXT="$(printf '%s' "$INPUT_TEXT" | tr '[:upper:]' '[:lower:]')"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
IS_TROLL=0

for word in "${BLOCKED_WORDS[@]}"; do
  if [[ "$LOWER_TEXT" == *"$word"* ]]; then
    IS_TROLL=1
    break
  fi
done

if [[ "$IS_TROLL" -eq 1 ]]; then
  # Tahimik na ilagay sa quarantine nang walang alert sa inyo
  printf '[%s] %s\n' "$TIMESTAMP" "$INPUT_TEXT" >> "$QUARANTINE_DIR/filtered.log"
  exit 0
else
  # I-save o ipasa lang ang matino / malinis na input
  printf '[%s] %s\n' "$TIMESTAMP" "$INPUT_TEXT" >> "$CLEAN_DIR/approved.log"
  printf 'APPROVED: %s\n' "$INPUT_TEXT"
fi
