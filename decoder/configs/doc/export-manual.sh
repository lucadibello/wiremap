#!/bin/bash

# This script is used to export the decoder microservice configuration manual to a PDF file.
cd ..
pandoc -s -o doc/decoder-configuration-manual.pdf README.md -H doc/deeplists.tex
cd doc