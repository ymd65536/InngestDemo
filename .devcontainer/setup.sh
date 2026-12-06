#!/usr/bin/env bash

set -euo pipefail

grep -qxF 'export PS1="$ "' ~/.bashrc || echo 'export PS1="$ "' >> ~/.bashrc

installer="$(mktemp)"
trap 'rm -f "$installer"' EXIT

curl -sSfL https://cli.inngest.com/install.sh -o "$installer"
sed -i 's/x86_64) arch="x86_64"/x86_64) arch="amd64"/' "$installer"
(
  cd /usr/local/bin
  sudo bash "$installer"
)
