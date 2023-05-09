#!/bin/bash

# This script is used to export the recorder microservice configuration manual to a PDF file.
cd ..
pandoc -s -o doc/recorder-configuration-manual.pdf README.md -H doc/deeplists.tex
cd doc
