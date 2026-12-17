#!/bin/bash

if [ $# = 0 ]; then
    echo "No arguments supplied"
elif [ $# = 1 ]; then
    a=$1
    echo $a;
elif [ $# = 2 ]; then
    a=$1;
    b=$2;
    echo $a;
    echo $b;
elif [ $# = 3 ]; then
    a=$1;
    b=$2;
    c=$3;
    echo $a;
    echo $b;
    echo $c;
else
    echo "Too many arguments"

fi