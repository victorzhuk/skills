#!/usr/bin/env bash
# Expect exactly HTTP 200 and one JSON object with status "ok".
if [[ $# != 1 || -z $1 ]]; then
  echo 'usage: check-health.sh URL' >&2
  exit 1
fi

body=$(mktemp) || exit 1
trap 'rm -f -- "$body"' EXIT
code=$(curl -q --silent --show-error --globoff --proto '=http,https' \
  --connect-timeout 1 --max-time 2 --max-filesize 65536 \
  --output "$body" --write-out '%{http_code}' -- "$1") || exit 1
[[ $code == 200 ]] || exit 1
jq -se 'length == 1 and (.[0] | type == "object" and .status == "ok")' "$body" >/dev/null || exit 1
