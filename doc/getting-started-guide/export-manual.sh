#!/bin/bash

# This script is used to export the getting started manual to a PDF file.
pandoc -s -o getting-started-guide.pdf getting-started.md -H deeplists.tex