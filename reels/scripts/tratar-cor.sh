#!/usr/bin/env bash
# Converte os vídeos HDR (HLG) do iPhone para SDR e aplica o tratamento de cor
# do reel: paredes azuis viram cinza-ardósia escuro, pele e bege ficam quentes,
# contraste suave e vinheta leve.
# Uso: scripts/tratar-cor.sh public/IMG_8635.mp4 public/IMG_8636.mp4
# Gera public/<nome>_tratado.mp4 ao lado de cada arquivo.
set -euo pipefail

TONEMAP="zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=mobius:desat=0:param=0.35,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
GRADE="selectivecolor=correction_method=absolute:blues='-0.42 0.03 0.2 0.4':cyans='-0.42 0 0.2 0.4',eq=saturation=0.82:contrast=1.08:gamma=0.86,curves=all='0/0.025 0.2/0.12 0.55/0.45 0.85/0.76 1/0.88',colorbalance=rs=-0.02:bs=0.03:rm=0.04:bm=-0.03:rh=0.04:gh=0.01:bh=-0.03,vignette=angle=PI/4.8"

for entrada in "$@"; do
	saida="${entrada%.*}_tratado.mp4"
	echo "Tratando $entrada → $saida"
	ffmpeg -v error -y -i "$entrada" -an \
		-vf "${TONEMAP},${GRADE}" \
		-c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p \
		-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
		-movflags +faststart "$saida"
done
