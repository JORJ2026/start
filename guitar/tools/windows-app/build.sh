#!/bin/sh
# Builds ManicRulesGuitar.exe (Windows, amd64) with the whole site embedded. Needs Go 1.22+.
set -e
cd "$(dirname "$0")"
rm -rf site && mkdir site
(cd ../.. && git archive HEAD) | tar -x -C site --exclude=downloads --exclude=analysis --exclude=tools --exclude=.github
GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -ldflags "-H windowsgui -s -w" -o ManicRulesGuitar.exe .
rm -f ManicRulesGuitar-1.0-Windows.zip && zip -q -9 ManicRulesGuitar-1.0-Windows.zip ManicRulesGuitar.exe Install-ManicRulesGuitar.bat README.txt
echo built ManicRulesGuitar-1.0-Windows.zip
