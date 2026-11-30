#!/usr/bin/env bash
set -euo pipefail

CLEAN_DIR="clean"
QUARANTINE_DIR="quarantine"

mkdir -p "$CLEAN_DIR" "$QUARANTINE_DIR"

DEATH_WORDS=(
  "death"
  "die"
  "kill"
  "mamatay"
  "patayin"
)

SEX_WORDS=(
  "sex"
  "xxx"
  "porn"
  "bold"
  "libog"
  "kantot"
  "jakol"
)

DISEASE_WORDS=(
  "disease"
  "virus"
  "infection"
  "sakit"
  "nakakahawa"
  "covid"
  "cancer"
)

PUTDOWN_WORDS=(
  "wala kang mararating"
  "walang mararating"
  "walang utang na loob"
  "walang kwenta"
  "walang silbi"
  "walang alam"
  "walang hiya"
  "walanghiya"
  "walang modo"
  "talunan"
  "loser"
  "basura"
  "d basura"
  "di basura"
  "hindi basura"
  "parang basura"
  "basurang"
  "pangit"
  "ang pangit"
  "panget"
  "ang panget"
  "d pangit"
  "di pangit"
  "hindi pangit"
  "chaka"
  "shonget"
  "nakakadiri"
  "kadiri"
  "ampaw"
  "hampas lupa"
  "traydor"
  "sinungaling"
  "manloloko"
  "papansin"
  "inggit"
  "inggitera"
  "inggitero"
  "mayabang"
  "ambisyosa"
  "ambisyoso"
  "pabida"
  "pa-victim"
  "sira ulo"
  "baliw"
  "loko"
)

LINK_WORDS=(
  "http://"
  "https://"
  "www."
)

OFFENSIVE_WORDS=(
  "bobo"
  "tanga"
  "gago"
  "puta"
  "ulol"
  "kupal"
  "buwisit"
  "leche"
  "punyeta"
  "scam"
  "fake"
  "free money"
)

BUYER_KEYWORDS=(
  "order"
  "buy"
  "price"
  "magkano"
  "available"
  "stock"
  "pa-order"
  "pabili"
  "shipping"
  "delivery"
)

INPUT_TEXT="${1:-}"

if [[ -z "$INPUT_TEXT" ]]; then
  echo "Gamit: $0 \"mensahe o comment na iche-check\""
  exit 1
fi

LOWER_TEXT="$(printf '%s' "$INPUT_TEXT" | tr '[:upper:]' '[:lower:]')"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
REASON=""

for word in "${LINK_WORDS[@]}"; do
  if [[ "$LOWER_TEXT" == *"$word"* ]]; then
    REASON="blocked_link"
    break
  fi
done

if [[ -z "$REASON" ]]; then
  for word in "${DEATH_WORDS[@]}"; do
    if [[ "$LOWER_TEXT" == *"$word"* ]]; then
      REASON="blocked_death"
      break
    fi
  done
fi

if [[ -z "$REASON" ]]; then
  for word in "${SEX_WORDS[@]}"; do
    if [[ "$LOWER_TEXT" == *"$word"* ]]; then
      REASON="blocked_sex"
      break
    fi
  done
fi

if [[ -z "$REASON" ]]; then
  for word in "${DISEASE_WORDS[@]}"; do
    if [[ "$LOWER_TEXT" == *"$word"* ]]; then
      REASON="blocked_disease"
      break
    fi
  done
fi

if [[ -z "$REASON" ]]; then
  for word in "${PUTDOWN_WORDS[@]}"; do
    if [[ "$LOWER_TEXT" == *"$word"* ]]; then
      REASON="blocked_putdown"
      break
    fi
  done
fi

if [[ -z "$REASON" ]]; then
  for word in "${OFFENSIVE_WORDS[@]}"; do
    if [[ "$LOWER_TEXT" == *"$word"* ]]; then
      REASON="blocked_offensive"
      break
    fi
  done
fi

if [[ -n "$REASON" ]]; then
  # Tahimik na log: timestamp at reason lang, walang alert at walang text ng troll
  printf '[%s] reason=%s\n' "$TIMESTAMP" "$REASON" >> "$QUARANTINE_DIR/filtered.log"
  exit 0
fi

TAG="GENERAL_CLEAN"
for bword in "${BUYER_KEYWORDS[@]}"; do
  if [[ "$LOWER_TEXT" == *"$bword"* ]]; then
    TAG="BUYER_LEAD"
    break
  fi
done

printf '[%s] [%s] %s\n' "$TIMESTAMP" "$TAG" "$INPUT_TEXT" >> "$CLEAN_DIR/approved.log"
printf '%s: %s\n' "$TAG" "$INPUT_TEXT"
