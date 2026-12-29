"""Gera public/img/boneco-henry.png, o personagem animado do topo, a partir de public/img/avatar-henry.png.
São três quadros lado a lado: normal, sorrindo e piscando. Precisa do Pillow.
Uso: python3 scripts/boneco.py   (mudou o desenho? mude também o nome do arquivo)"""
from PIL import Image

LADO, ESCALA = 48, 8  # quadro de 48 pixels do desenho, mostrado em 48px na tela: um para um, sem borrar
X0, Y0 = 8, 5         # canto do recorte no desenho original de 64x64
FUNDO, PELE, TRACO, BRANCO = (225, 225, 225), (201, 142, 106), (46, 15, 36), (255, 255, 255)

base = Image.open("public/img/avatar-henry.png").convert("RGB").resize((64, 64), Image.NEAREST)


def pinta(im, cor, *trechos):
    for y, x1, x2 in trechos:
        for x in range(x1, x2 + 1):
            im.putpixel((x, y), cor)


def sorrindo():
    im = base.copy()
    for x1 in (22, 34):  # sobrancelhas dois pixels acima
        faixa = im.crop((x1, 23, x1 + 8, 27))
        pinta(im, PELE, *((y, x1, x1 + 7) for y in range(23, 27)))
        im.paste(faixa, (x1, 21))
    pinta(im, TRACO, (41, 27, 36), (42, 28, 35))
    pinta(im, BRANCO, (41, 28, 35))
    return im


def piscando():
    im = sorrindo()
    pinta(im, PELE, *((y, 35, 40) for y in range(28, 32)))
    pinta(im, TRACO, (29, 36, 39), (30, 35, 35), (30, 40, 40))
    return im


tira = Image.new("RGBA", (LADO * 3, LADO))
for n, quadro in enumerate((base, sorrindo(), piscando())):
    corte = quadro.crop((X0, Y0, X0 + LADO, Y0 + LADO)).convert("RGBA")
    corte.putdata([(0, 0, 0, 0) if p[:3] == FUNDO else p for p in corte.getdata()])
    tira.paste(corte, (n * LADO, 0))
tira.resize((tira.width * ESCALA, LADO * ESCALA), Image.NEAREST).quantize(16).save("public/img/boneco-henry.png", optimize=True)
