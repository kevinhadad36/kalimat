# sheet.sh sortie largeur t...   : rend des images fixes en parallèle et les assemble
export NODE_PATH=$(npm root -g); out=$1; w=$2; shift 2; A=("$@"); n=${#A[@]}; h=$(( (n+2)/3 ))
for((i=0;i<n;i+=h));do node render.js stills "${A[@]:i:h}" & done 2>&1; wait
in=""; f=""; l=""; for((i=0;i<n;i++));do in+=" -i st_${A[i]}.jpg"; f+="[$i]scale=$w:-1[a$i];"; l+="[a$i]"; done
ffmpeg -v error -y $in -filter_complex "$f${l}xstack=inputs=$n:grid=3x$((n/3))" -frames:v 1 $out
