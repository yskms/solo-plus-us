#!/bin/zsh
set -e
# 使い方: build-header.sh <元画像> <出力> <名前の後半> <サブタイトル> <後半のフォント> <サブタイトルのフォント>
# 元画像は raw/app-store-header-base.png（ロゴと背景だけを使う）
ORIG=$1; OUT=$2; L1=$3; L2=$4; F1=$5; F2=$6
AB="/System/Library/Fonts/Supplemental/Arial Black.ttf"
W=3840; H=1646
# 背景: 文字の無い列(x=3700)を横に引き伸ばし、元画像のロゴ部分(x<1600)を重ねる
magick $ORIG -crop 1x${H}+3700+0 +repage -scale ${W}x${H}\! \
  \( $ORIG -crop 1600x${H}+0+0 +repage \) -geometry +0+0 -composite \
  -gravity NorthWest \
  -font "$AB" -pointsize 300 -fill '#1f2937' -annotate +1660+520 'Solo + Us' \
  -font "$F1" -pointsize 150 -fill '#1f2937' -annotate +1668+880 "$L1" \
  -font "$F2" -pointsize 100 -fill '#6b7280' -annotate +1672+1100 "$L2" \
  $OUT
