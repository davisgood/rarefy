#!/bin/sh
# Renders every picture in ../art (a few minutes on 4 cores). Needs g++, python3 and Pillow.
set -e; cd "$(dirname "$0")"; mkdir -p out
for f in balloon fly env; do g++ -O3 -ffast-math -march=native -pthread $f.cpp -o $f; done
for i in 0 1 2 3; do ./env land .85 $i; done; ./env space 1; ./env cloud 1; ./fly 240; ./balloon 200 0 18 420
python3 convert.py ../art
