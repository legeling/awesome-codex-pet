<div align="center">

# Awesome Codex Pet

[English](../../README.md) | [简体中文](../zh-CN/README.md) | [한국어](../ko/README.md) | [日本語](../ja/README.md) | Español

<h2><a href="https://codexpet.top/es">Explora e instala mascotas gratuitas de Codex en codexpet.top →</a></h2>

<p><strong>Awesome Codex Pet es una galería gratuita de mascotas creadas por la comunidad. Puedes revisar sus animaciones, instalar tus favoritas sin clonar el repositorio o pedir un personaje que todavía no exista.</strong></p>

<p><a href="https://codexpet.top/es"><strong>Explorar mascotas</strong></a> · <a href="https://codexpet.top/es/install"><strong>Instalar una mascota</strong></a> · <a href="https://codexpet.top/es/request"><strong>Pedir un personaje</strong></a></p>

<a href="https://codexpet.top/es"><img src="../../assets/cover/awesome-codex-pet-cover.png" alt="Abrir la galería de Awesome Codex Pet"></a>

![pets: 430](https://img.shields.io/badge/pets-430-2ea44f) ![categories: 11](https://img.shields.io/badge/categories-11-0969da) ![languages: en | zh--CN | ko | ja | es](https://img.shields.io/badge/languages-en%20%7C%20zh--CN%20%7C%20ko%20%7C%20ja%20%7C%20es-8250df) ![code: MIT](https://img.shields.io/badge/code-MIT-111111) ![assets: CC BY--NC 4.0](https://img.shields.io/badge/assets-CC%20BY--NC%204.0-f97316) ![install: one command](https://img.shields.io/badge/install-one%20command-111111) [![Pet previews](https://github.com/legeling/awesome-codex-pet/actions/workflows/pet-previews.yml/badge.svg)](https://github.com/legeling/awesome-codex-pet/actions/workflows/pet-previews.yml)

</div>

Este repositorio es el catálogo fuente de [codexpet.top](https://codexpet.top/es). Conserva los paquetes instalables, la autoría y procedencia, las colecciones, las herramientas de validación y el historial de contribuciones.

## Características

- **Instalación con un comando** — sin clonar ni configurar manualmente; funciona en macOS, Linux y Windows
- **Galería comunitaria gratuita** — animaciones completas, colecciones, perfiles, clasificación semanal, Me gusta y opciones para compartir
- **Peticiones gratuitas** — publica un personaje y sus referencias sin crear un spritesheet; la realización y aceptación no están garantizadas
- **Contribuciones asistidas por IA** — Codex puede ayudar a crear, reparar, validar y enviar una mascota

Cada mascota es un paquete pequeño de solo tres archivos:

```text
pets/<pet-slug>--<author-slug>/
├── submission.json
├── pet.json
└── spritesheet.webp
```

`submission.json.name` es el nombre de respaldo obligatorio. Los nombres traducidos solo se muestran cuando el autor los proporciona expresamente; el sitio no inventa traducciones de personajes.

## Versiones de mascotas

| Version | Atlas               | Runtime metadata                      | Uso                                             |
| ------- | ------------------- | ------------------------------------- | ----------------------------------------------- |
| v1      | `1536x1872`, 8 × 9  | omit `spriteVersionNumber` or set `1` | Animaciones estándar heredadas                  |
| v2      | `1536x2288`, 8 × 11 | `spriteVersionNumber: 2`              | Animaciones estándar y 16 direcciones de mirada |

## Instalación rápida

No necesitas clonar el repositorio. Instala Node.js 20+ y usa el mismo comando npm en cualquier sistema. El instalador verifica el manifiesto y los hashes SHA-256, y exige `--force` para reemplazar un paquete existente.

```bash
# Node.js 20+ · macOS / Linux / Windows
npx --yes @legeling/codex-pet install firefly--lingxiaotian
```

[CLI: list / search / download / contribute](https://github.com/legeling/awesome-codex-pet/blob/main/docs/cli.md)

```bash
npx @legeling/codex-pet
```

## Catálogo de mascotas

**[Ver todas las mascotas y animaciones →](https://codexpet.top/es)**

<table width="100%">
<tr><td align="center" width="20%"><a href="https://codexpet.top/pets/firefly--lingxiaotian"><img src="https://codexpet.top/assets/previews/firefly--lingxiaotian/webp/idle.webp?v=8b537ac0625a" alt="Firefly" width="160" height="173"><br>Firefly</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/kid-goku--julianhuang"><img src="https://codexpet.top/assets/previews/kid-goku--julianhuang/webp/idle.webp?v=70463f9aa503" alt="Kid Goku" width="160" height="173"><br>Kid Goku</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/rem--l1"><img src="https://codexpet.top/assets/previews/rem--l1/webp/idle.webp?v=53af611075f9" alt="Rem" width="160" height="173"><br>Rem</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/happynailong--aquaxyy"><img src="https://codexpet.top/assets/previews/happynailong--aquaxyy/webp/idle.webp?v=4c2ec24d93f6" alt="大笑奶龙" width="160" height="173"><br>大笑奶龙</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/shinchan--chenxin-dlut"><img src="https://codexpet.top/assets/previews/shinchan--chenxin-dlut/webp/idle.webp?v=f971f29dbb52" alt="Shinchan" width="160" height="173"><br>Shinchan</a></td></tr>
<tr><td align="center" width="20%"><a href="https://codexpet.top/pets/frieren--lingxiaotian"><img src="https://codexpet.top/assets/previews/frieren--lingxiaotian/webp/idle.webp?v=b43f4db40238" alt="Frieren" width="160" height="173"><br>Frieren</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/buba--yurcek"><img src="https://codexpet.top/assets/previews/buba--yurcek/webp/idle.webp?v=820314c768d4" alt="Buba" width="160" height="173"><br>Buba</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/paimon--lingxiaotian"><img src="https://codexpet.top/assets/previews/paimon--lingxiaotian/webp/idle.webp?v=c39948f2b68f" alt="Paimon" width="160" height="173"><br>Paimon</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/usachi--jack"><img src="https://codexpet.top/assets/previews/usachi--jack/webp/idle.webp?v=b6719f669189" alt="乌萨奇" width="160" height="173"><br>乌萨奇</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/conan--chenxin-dlut"><img src="https://codexpet.top/assets/previews/conan--chenxin-dlut/webp/idle.webp?v=622395d707ae" alt="Conan" width="160" height="173"><br>Conan</a></td></tr>
<tr><td align="center" width="20%"><a href="https://codexpet.top/pets/furina--lingxiaotian"><img src="https://codexpet.top/assets/previews/furina--lingxiaotian/webp/idle.webp?v=6e248a827c0d" alt="Furina" width="160" height="173"><br>Furina</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/doraemon--xueshi"><img src="https://codexpet.top/assets/previews/doraemon--xueshi/webp/idle.webp?v=360d4d33e56b" alt="Doraemon" width="160" height="173"><br>Doraemon</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/jiji--yena"><img src="https://codexpet.top/assets/previews/jiji--yena/webp/idle.webp?v=afd624dbe0b5" alt="Jiji" width="160" height="173"><br>Jiji</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/citlali--zaytsevzy"><img src="https://codexpet.top/assets/previews/citlali--zaytsevzy/webp/idle.webp?v=5784207e1729" alt="Citlali" width="160" height="173"><br>Citlali</a></td><td align="center" width="20%"><a href="https://codexpet.top/pets/miku--lingxiaotian"><img src="https://codexpet.top/assets/previews/miku--lingxiaotian/webp/idle.webp?v=c687bc2a357e" alt="Miku" width="160" height="173"><br>Miku</a></td></tr>
</table>

<details>
<summary>Índice completo (solo texto) · 430</summary>

### Personajes de videojuegos

<ul>
<li><a href="../../pets/firefly--lingxiaotian">Firefly</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/acheron--lingxiaotian">Acheron</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/arlecchino--lingxiaotian">Arlecchino</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/black-swan--lingxiaotian">Black Swan</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/blazer-god--sou2c1">Blazer God</a> · por <a href="https://github.com/SOU2C1">@SOU2C1</a> · v1</li>
<li><a href="../../pets/buba--yurcek">Buba</a> · por @yurcek · v1</li>
<li><a href="../../pets/castorice--lingxiaotian">Castorice</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/chen--chenxin-dlut">Chen</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/citlali--zaytsevzy">Citlali</a> · por <a href="https://github.com/ZaytsevZY">@ZaytsevZY</a> · v2</li>
<li><a href="../../pets/columbina--zhou-jianwen">Columbina</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/cyrene--lingxiaotian">Cyrene</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/denia-portrait--zhou-jianwen">Denia Portrait</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/dimo-stand--god-wu">Dimo</a> · por @god-wu · v1</li>
<li><a href="../../pets/doro--godxxy1229">Doro</a> · por <a href="https://github.com/godxxy1229">@godxxy1229</a> · v2</li>
<li><a href="../../pets/doro--lingxiaotian">Doro</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/doro--vaevie">Doro</a> · por <a href="https://github.com/vaevie">@vaevie</a> · v2</li>
<li><a href="../../pets/evanescia-lunar-blossoming--jasdfgh">Evanescia · Lunar Blossoming</a> · por <a href="https://github.com/Jasdfgh">@Jasdfgh</a> · v2</li>
<li><a href="../../pets/faust--legeling">Faust</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/feixiao--lingxiaotian">Feixiao</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/furina--lingxiaotian">Furina</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/ganyu--chenxin-dlut">Ganyu</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/hu-tao--lingxiaotian">Hu Tao</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/hyacine--kurisu">Hyacine</a> · por <a href="https://github.com/kurisu994">@kurisu994</a> · v2</li>
<li><a href="../../pets/isaac--foggy-whale">Isaac</a> · por <a href="https://github.com/Foggy-whale">@Foggy-whale</a> · v2</li>
<li><a href="../../pets/kafka-pocket--chaorookie">Kafka Pocket</a> · por <a href="https://github.com/chaoRookie">@chaoRookie</a> · v1</li>
<li><a href="../../pets/kamisato-ayaka--lingxiaotian">Kamisato Ayaka</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/klee--chenxin-dlut">Klee</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/klee-desk--ayanxu56-boop">KleeDesk</a> · por <a href="https://github.com/ayanxu56-boop">@ayanxu56-boop</a> · v2</li>
<li><a href="../../pets/kuro-chibi--kuroneko-night">Kuro Chibi</a> · por <a href="https://github.com/KuroNeko-night">@KuroNeko-night</a> · v2</li>
<li><a href="../../pets/lappland--chenxin-dlut">Lappland</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/little-black-mage--libertis">Little Black Mage</a> · por @libertis · v1</li>
<li><a href="../../pets/magdalene--wraymark">Magdalene</a> · por <a href="https://github.com/WrayMark">@WrayMark</a> · v2</li>
<li><a href="../../pets/march-7th--chenxin-dlut">March 7th</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/marisa-kirisame--eigentom">Marisa Kirisame</a> · por <a href="https://github.com/EigenTom">@eigentom</a> · v2</li>
<li><a href="../../pets/maya-fey--kbz1121">Maya Fey</a> · por @kbz1121 · v2</li>
<li><a href="../../pets/missile--zpzjzj">Missile</a> · por <a href="https://github.com/zpzjzj">@zpzjzj</a> · v2</li>
<li><a href="../../pets/miyabi--eric-terminal">Miyabi</a> · por <a href="https://codex-pets.net/users/eric-terminal">@eric-terminal</a> · v1</li>
<li><a href="../../pets/nahida--lingxiaotian">Nahida</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/navia--lingxiaotian">Navia</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/om-nom--kasyan1337">Om Nom</a> · por <a href="https://github.com/kasyan1337">@kasyan1337</a> · v2</li>
<li><a href="../../pets/paimon--lingxiaotian">Paimon</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/phoebe--chenxin-dlut">Phoebe</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/raiden-shogun--lingxiaotian">Raiden Shogun</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/reimu--lingxiaotian">Reimu</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/remielle-dan--erlla">Remielle-Dan / Leimi</a> · por <a href="https://github.com/Erlla">@Erlla</a> · v2</li>
<li><a href="../../pets/robin--lingxiaotian">Robin</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/rosmontis--flovst">Rosmontis</a> · por @flovst · v2</li>
<li><a href="../../pets/ruan-mei--lingxiaotian">Ruan Mei</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/silver-wolf--lingxiaotian">Silver Wolf</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/sky-whitebird--legeling">Sky White Bird</a> · por @legeling · v2</li>
<li><a href="../../pets/sonetto--chenxin-dlut">Sonetto</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/sparkle--lingxiaotian">Sparkle</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/steve--laozhengzaici">Steve</a> · por <a href="https://github.com/laozhengzaici">@laozhengzaici</a> · v2</li>
<li><a href="../../pets/susuta--xiangzi529">Susuta</a> · por <a href="https://github.com/Xiangzi529">@Xiangzi529</a> · v2</li>
<li><a href="../../pets/tingyun--lingxiaotian">Tingyun</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/vertin--chenxin-dlut">Vertin</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/yoimiya--chenxin-dlut">Yoimiya</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/zani--chenxin-dlut">Zani</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/angelina-the-mellow-wish--nagic0">予愿安洁莉娜</a> · por @nagic0 · v2</li>
<li><a href="../../pets/yae-miko--legeling">八重神子</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/kaltsit-esperanta--saltysth">凯尔希·思衡托</a> · por <a href="https://github.com/Saltysth">@Saltysth</a> · v2</li>
<li><a href="../../pets/dingding-devil--legeling">叮叮恶魔</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/ye-shunguang-bangboo--huanghan">叶瞬光邦布</a> · por <a href="https://github.com/hanhuang22">@hanhuang22</a> · v2</li>
<li><a href="../../pets/terraria-guide--laozhengzaici">向导</a> · por <a href="https://github.com/laozhengzaici">@laozhengzaici</a> · v2</li>
<li><a href="../../pets/virtuosa--legeling">塑心阿尔图罗</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/dnf-female-ammo--qunboo">女弹药Q</a> · por <a href="https://github.com/QunBoo">@QunBoo</a> · v1</li>
<li><a href="../../pets/iuno--legeling">尤诺</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/kudryavka-noumi--fantasy801">库特</a> · por @fantasy801 · v2</li>
<li><a href="../../pets/wukong--jorge-cuevas90003">悟空</a> · por <a href="https://github.com/Jorge-Cuevas90003">@Jorge-Cuevas90003</a> · v2</li>
<li><a href="../../pets/flutter-mane--jjkun28">振翼发</a> · por <a href="https://github.com/JJkun28">@JJkun28</a> · v1</li>
<li><a href="../../pets/doudizhu-laonongmin--chenyijing131-art">斗地主老农民</a> · por <a href="https://github.com/chenyijing131-art">@chenyijing131-art</a> · v2</li>
<li><a href="../../pets/new-covenant-exusiai--chenxin-dlut">新约能天使</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/regulus-star-antimony--chenxin-dlut">星锑</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/lin-pianpian-first-meeting--legeling">林翩翩（初遇）</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/lin-pianpian-date--legeling">林翩翩（约会）</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/lin-pianpian-flower-street--legeling">林翩翩（花街）</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/lin-pianpian-courtesan--legeling">林翩翩（花魁）</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/hikari-seated--masashitoda1">橘光</a> · por <a href="https://github.com/MasashiToda1">@MasashiToda1</a> · v2</li>
<li><a href="../../pets/shen-xinghui--legeling">沈星回</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/paimon-best-companion--makashibata">派蒙-最好的伙伴</a> · por @makashibata · v2</li>
<li><a href="../../pets/neptune--legeling">涅普缇努</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/aimisi--legeling">爱弥斯</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/elysia--legeling">爱莉希雅</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/chillet--legeling">疾旋鼬</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/aventurine-plush-bird--legeling">砂金毛绒鸟</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/si--shitianyaa">祀 · Si</a> · por @shitianyaa · v2</li>
<li><a href="../../pets/stinky-spike--jjkun28">臭臭斯派克</a> · por <a href="https://github.com/JJkun28">@JJkun28</a> · v2</li>
<li><a href="../../pets/jiuhu--legeling">酒狐</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/suzuran--nigeniged">铃兰</a> · por <a href="https://github.com/nigeniged">@nigeniged</a> · v2</li>
<li><a href="../../pets/arona--legeling">阿罗那</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/ghost-squeak--jjkun28">鬼马史魁克</a> · por <a href="https://github.com/JJkun28">@JJkun28</a> · v2</li>
<li><a href="../../pets/youmu--ai-generated">魂魄妖梦</a> · por @ai-generated · v2</li>
<li><a href="../../pets/zayne--legeling">黎深</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
</ul>

### Personajes de anime

<ul>
<li><a href="../../pets/zero-two--mingqingmozhao">02</a> · por @mingqingmozhao · v1</li>
<li><a href="../../pets/agumon--legeling">Agumon</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/ai-hayasaka--zhou-jianwen">Ai Hayasaka</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/amadeus--legeling">Amadeus</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/anya--chenxin-dlut">Anya</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/asuka--maxg24">Asuka</a> · por <a href="https://codex-pets.net/users/maxg24">@maxg24</a> · v1</li>
<li><a href="../../pets/buttercup--legeling">Buttercup</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/chibi-rei-pet--bendy">Chibi Rei Pet</a> · por @Bendy · v1</li>
<li><a href="../../pets/chiikawa--godxxy1229">Chiikawa</a> · por <a href="https://github.com/godxxy1229">@godxxy1229</a> · v2</li>
<li><a href="../../pets/chika-fujiwara--zsoujin">Chika Fujiwara</a> · por <a href="https://github.com/zsoujin">@zsoujin</a> · v2</li>
<li><a href="../../pets/chotu--makriman">Chotu</a> · por <a href="https://github.com/makriman">@makriman</a> · v2</li>
<li><a href="../../pets/conan--chenxin-dlut">Conan</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/doraemon--xueshi">Doraemon</a> · por <a href="https://codex-pets.net/users/xueshi">@xueshi</a> · v1</li>
<li><a href="../../pets/doraemon-16-gaze--4whmmhw4-arch">Doraemon: 16 Directions, One Mouse to Avoid</a> · por <a href="https://github.com/4whmmhw4-arch">@4whmmhw4-arch</a> · v2</li>
<li><a href="../../pets/elaina--nyakku-shigure">Elaina</a> · por <a href="https://codex-pets.net/users/nyakku-shigure">@nyakku-shigure</a> · v1</li>
<li><a href="../../pets/emilia--zhou-jianwen">Emilia</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/eren--ash-sw">Eren</a> · por <a href="https://codex-pets.net/users/ash-sw">@ash-sw</a> · v1</li>
<li><a href="../../pets/fang-yuan--kelleszzz">Fang Yuan</a> · por <a href="https://github.com/kelleszzz">@kelleszzz</a> · v2</li>
<li><a href="../../pets/frenda--ma3-02">Frenda</a> · por @ma3-02 · v2</li>
<li><a href="../../pets/frieren--lingxiaotian">Frieren</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/frostbell--andyzheng0715">Frostbell</a> · por <a href="https://github.com/AndyZHENG0715">@AndyZHENG0715</a> · v2</li>
<li><a href="../../pets/fushi--legeling">Fushi</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/genos-pixel--patrickxunuo">Genos Pixel</a> · por <a href="https://github.com/patrickxunuo">@patrickxunuo</a> · v2</li>
<li><a href="../../pets/zhuzhuxia--ryde-play">GG Bond</a> · por <a href="https://github.com/RYDE-PLAY">@RYDE-PLAY</a> · v2</li>
<li><a href="../../pets/gojo--lilokhalikfa">Gojo</a> · por <a href="https://codex-pets.net/users/lilokhalikfa">@lilokhalikfa</a> · v1</li>
<li><a href="../../pets/hachiware--godxxy1229">Hachiware</a> · por <a href="https://github.com/godxxy1229">@godxxy1229</a> · v2</li>
<li><a href="../../pets/han-li--metro186">Han Li</a> · por <a href="https://github.com/metro186">@metro186</a> · v2</li>
<li><a href="../../pets/hanako-kun--legeling">Hanako-kun</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/holo--james991116">Holo</a> · por <a href="https://github.com/James991116">@James991116</a> · v2</li>
<li><a href="../../pets/ikaros--icarus-alpha">Ikaros</a> · por <a href="https://codex-pets.net/users/icarus-alpha">@icarus-alpha</a> · v1</li>
<li><a href="../../pets/inori-yuzuriha--legeling">Inori Yuzuriha</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/isekaijoucho--siiverash">Isekaijoucho</a> · por <a href="https://github.com/SiIverAsh">@SiIverAsh</a> · v1</li>
<li><a href="../../pets/jolyne-cujoh--d2682787206-sys">Jolyne Cujoh</a> · por <a href="https://github.com/d2682787206-sys">@d2682787206-sys</a> · v2</li>
<li><a href="../../pets/kaguya-luna--enclairfarron">Kaguya Luna</a> · por <a href="https://github.com/enclairfarron">@enclairfarron</a> · v2</li>
<li><a href="../../pets/kaiju-no-8--terry878">Kaiju No. 8</a> · por @TERRY878 · v2</li>
<li><a href="../../pets/kid--chenxin-dlut">Kid</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/kid-goku--julianhuang">Kid Goku</a> · por <a href="https://codex-pets.net/users/julianhuang">@julianhuang</a> · v1</li>
<li><a href="../../pets/kurimanju--legeling">Kurimanju</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/levi--emrecb">Levi</a> · por <a href="https://codex-pets.net/users/emrecb">@emrecb</a> · v1</li>
<li><a href="../../pets/light-fury--legeling">Light Fury</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/luffy-gear-5--jordsshmords1">Luffy Gear 5</a> · por <a href="https://codex-pets.net/users/jordsshmords1">@jordsshmords1</a> · v1</li>
<li><a href="../../pets/luoxiaohei-3d--jrhu0048">luoxiaohei</a> · por <a href="https://github.com/JRHU0048">@JRHU0048</a> · v2</li>
<li><a href="../../pets/mahiro--lingxiaotian">Mahiro</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/makima-coat--yuyuabc1">Makima (Coat)</a> · por <a href="https://github.com/yuyuabc1">@yuyuabc1</a> · v2</li>
<li><a href="../../pets/makimamini--1sh1ro">MakimaMini</a> · por @1sh1ro · v1</li>
<li><a href="../../pets/makisekurisu--m1gr4ine">Makise Kurisu</a> · por @m1gr4ine · v1</li>
<li><a href="../../pets/mihari--hyoni1129">Mihari</a> · por <a href="https://github.com/Hyoni1129">@Hyoni1129</a> · v1</li>
<li><a href="../../pets/mikoto--lingxiaotian">Mikoto</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/miku--lingxiaotian">Miku</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
<li><a href="../../pets/mirai-kuriyama--zhou-jianwen">Mirai Kuriyama</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/misaka-network--ldl1234">Misaka Network</a> · por <a href="https://github.com/ldl1234">@ldl1234</a> · v2</li>
<li><a href="../../pets/nazuna-nanakusa--puzzlemoondev">Nazuna Nanakusa</a> · por <a href="https://github.com/puzzlemoondev">@puzzlemoondev</a> · v2</li>
<li><a href="../../pets/nazuna-nanakusa-coat--puzzlemoondev">Nazuna Nanakusa (Coat)</a> · por <a href="https://github.com/puzzlemoondev">@puzzlemoondev</a> · v2</li>
<li><a href="../../pets/nimbus--soraberu">Nimbus</a> · por <a href="https://codex-pets.net/users/soraberu">@soraberu</a> · v1</li>
<li><a href="../../pets/niu-lai--wynn">Niu Lai</a> · por <a href="https://github.com/zhou-jianwen">@wynn</a> · v2</li>
<li><a href="../../pets/penpen--busangukbap">PEN²</a> · por <a href="https://github.com/BusanGukbap">@BusanGukbap</a> · v2</li>
<li><a href="../../pets/rem--l1">Rem</a> · por <a href="https://codex-pets.net/users/l1">@l1</a> · v1</li>
<li><a href="../../pets/reze--zhou-jianwen">Reze</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/rinami--siiverash">Rinami Himesaki</a> · por <a href="https://github.com/SiIverAsh">@SiIverAsh</a> · v1</li>
<li><a href="../../pets/roxy-pixel--gravity">Roxy Pixel</a> · por @gravity · v1</li>
<li><a href="../../pets/ryo-yamada--zhou-jianwen">Ryo Yamada</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/saber--petdex-zhenyou-ling">Saber</a> · por @真宵 绫. · v1</li>
<li><a href="../../pets/saitama-pixel--patrickxunuo">Saitama Pixel</a> · por <a href="https://github.com/patrickxunuo">@patrickxunuo</a> · v2</li>
<li><a href="../../pets/sakamoto--zpzjzj">Sakamoto</a> · por <a href="https://github.com/zpzjzj">@zpzjzj</a> · v2</li>
<li><a href="../../pets/gintoki-pixel--yuu-m">Sakata Gintoki</a> · por @Yuu M. · v1</li>
<li><a href="../../pets/shinchan--chenxin-dlut">Shinchan</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/snoopy--zhou-jianwen">Snoopy</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/takamatsu-tomori--a1wace-dev">Takamatsu Tomori</a> · por @A1wace-dev · v2</li>
<li><a href="../../pets/togawa-sakiko--enclairfarron">Togawa Sakiko</a> · por <a href="https://github.com/enclairfarron">@enclairfarron</a> · v2</li>
<li><a href="../../pets/toothless--legeling">Toothless</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/toyama-kasumi--lsmd23">Toyama Kasumi</a> · por <a href="https://github.com/lsmd23">@lsmd23</a> · v2</li>
<li><a href="../../pets/tusk-act1--zaman-emm">Tusk ACT1</a> · por <a href="https://github.com/zaman-emm">@zaman-emm</a> · v2</li>
<li><a href="../../pets/violet--lazenca">Violet</a> · por <a href="https://codex-pets.net/users/lazenca">@lazenca</a> · v1</li>
<li><a href="../../pets/wakaba-mutsumi--carambola">Wakaba Mutsumi</a> · por @Carambola · v2</li>
<li><a href="../../pets/wakaba-mutsumi--st0ff3l">Wakaba Mutsumi</a> · por @St0ff3l · v2</li>
<li><a href="../../pets/zi-ling-white--zhou-jianwen">Zi Ling</a> · por <a href="https://github.com/zhou-jianwen">@zhou-jianwen</a> · v2</li>
<li><a href="../../pets/chiikawa--seoyoung-kim-kr">치이카와</a> · por <a href="https://github.com/seoyoung-kim-kr">@seoyoung-kim-kr</a> · v2</li>
<li><a href="../../pets/uesugi-erii--ricardo-2005">上杉绘梨衣codex宠物</a> · por <a href="https://github.com/Ricardo-2005">@Ricardo-2005</a> · v2</li>
<li><a href="../../pets/inosuke-hashibira--wangfan002">伊之助 Q版 丰富动作</a> · por @wangfan002 · v1</li>
<li><a href="../../pets/miku-sea--legeling">初音未来·海色</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/nangong-wan--bpup">南宫婉</a> · por <a href="https://github.com/bpup">@bpup</a> · v2</li>
<li><a href="../../pets/zenitsu-agatsuma--wangfan002">善逸 Q版 丰富动作</a> · por @wangfan002 · v1</li>
<li><a href="../../pets/kita-ikuyo--legeling">喜多郁代</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/cinnamoroll--legeling">大耳狗</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/dashu--legeling">大鼠</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/giyu-tomioka--wangfan002">富冈义勇 Q版 丰富动作</a> · por @wangfan002 · v1</li>
<li><a href="../../pets/xiaofei--fanfan-436">小菲</a> · por <a href="https://github.com/Fanfan-436">@Fanfan-436</a> · v2</li>
<li><a href="../../pets/ryo-yamada-snail--legeling">山田凉 · 蜗牛骑手</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/muichiro-tokito--wangfan002">时透无一郎 Q版 空灵动作</a> · por @wangfan002 · v1</li>
<li><a href="../../pets/asuka--masashitoda1">明日香</a> · por <a href="https://github.com/MasashiToda1">@MasashiToda1</a> · v2</li>
<li><a href="../../pets/otama--legeling">海贼王小玉</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/tushan-susu--legeling">涂山苏苏</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/sherry--lyu">灰原哀</a> · por <a href="https://github.com/nagi-hikaru">@nagi-hikaru</a> · v2</li>
<li><a href="../../pets/tanjiro-kamado--wangfan002">炭治郎 Q版 丰富动作</a> · por @wangfan002 · v1</li>
<li><a href="../../pets/nezuko-kamado--wangfan002">祢豆子 Q版 丰富动作</a> · por @wangfan002 · v1</li>
<li><a href="../../pets/luo-xiaohei--legeling">罗小黑</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/luo-xiaohei--makashibata">罗小黑</a> · por @makashibata · v2</li>
<li><a href="../../pets/reze--legeling">蕾潔</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/fujiwara-chika--klmklmnb">藤原千花</a> · por <a href="https://github.com/klmklmnb">@klmklmnb</a> · v2</li>
<li><a href="../../pets/nijika--amia">虹夏</a> · por <a href="https://github.com/amiaverse">@amiaverse</a> · v2</li>
<li><a href="../../pets/hongmao--legeling">虹猫少侠</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/shinobu-kocho--wangfan002">蝴蝶忍 Q版 华丽动作</a> · por @wangfan002 · v1</li>
<li><a href="../../pets/beatrice--legeling">贝阿朵莉丝</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/yinyue-white--cfbarrack1-wq">银月·白衣</a> · por <a href="https://github.com/cfbarrack1-wq">@cfbarrack1-wq</a> · v2</li>
<li><a href="../../pets/alphonse--legeling">阿尔冯斯</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/han-li--legeling">韩立</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/han-li-nascent-soul--legeling">韩立元婴</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/classic-wukong--legeling">齐天大圣孙悟空</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/bocchi--lingxiaotian">Bocchi</a> · por <a href="https://github.com/legeling">@legeling</a> · v1</li>
</ul>

### Personajes originales

<ul>
<li><a href="../../pets/aiko--chenxin-dlut">Aiko</a> · por <a href="https://github.com/chenxin-dlut">@chenxin-dlut</a> · v1</li>
<li><a href="../../pets/chud-codex--jorge-cuevas90003">Chud Codex</a> · por <a href="https://github.com/Jorge-Cuevas90003">@Jorge-Cuevas90003</a> · v2</li>
<li><a href="../../pets/codexy--z19t">Codexy</a> · por <a href="https://github.com/z19t">@z19t</a> · v2</li>
<li><a href="../../pets/diana--am">Diana</a> · por @am · v1</li>
<li><a href="../../pets/gulf-arab--taufikly">Gulf Arab</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v2</li>
<li><a href="../../pets/hajimi--zeyuwang1999">Hajimi</a> · por <a href="https://github.com/zeyuwang1999">@zeyuwang1999</a> · v1</li>
<li><a href="../../pets/hamo--haipengzzz">Hamo</a> · por <a href="https://github.com/haipengzzz">@haipengzzz</a> · v2</li>
<li><a href="../../pets/hana2--initiatione">Hana2</a> · por <a href="https://github.com/initiatione">@initiatione</a> · v1</li>
<li><a href="../../pets/iris--yau-427">Iris</a> · por <a href="https://github.com/Yau-427">@Yau-427</a> · v2</li>
<li><a href="../../pets/jesse-the-fox--itjesse">JesseTheFox</a> · por <a href="https://github.com/ITJesse">@ITJesse</a> · v2</li>
<li><a href="../../pets/joker--oytyo">Joker</a> · por @oytyo · v2</li>
<li><a href="../../pets/linnea--nyakku-shigure">Linnea</a> · por @nyakku-shigure · v1</li>
<li><a href="../../pets/lumei--dagwbl">Lumei</a> · por <a href="https://github.com/Dagwbl">@Dagwbl</a> · v2</li>
<li><a href="../../pets/mia--karvachiik-lgtm">Mia</a> · por <a href="https://github.com/karvachiik-lgtm">@karvachiik-lgtm</a> · v2</li>
<li><a href="../../pets/mika--rotl24">Mika</a> · por <a href="https://github.com/ROTl24">@ROTl24</a> · v1</li>
<li><a href="../../pets/minty--somnusochi">Minty</a> · por <a href="https://github.com/Somnusochi">@Somnusochi</a> · v2</li>
<li><a href="../../pets/plains-chief--taufikly">Plains Chief</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v2</li>
<li><a href="../../pets/ruruka--ltmcliao-cmyk">RuRuKa</a> · por <a href="https://github.com/ltmcliao-cmyk">@ltmcliao-cmyk</a> · v1</li>
<li><a href="../../pets/shian-helper--mistyshen">Shian</a> · por <a href="https://github.com/mistyShen">@mistyShen</a> · v1</li>
<li><a href="../../pets/shikong--zhou-jianwen">Shikong</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/taiji-tuanzi--zgc37359-lang">Taiji Tuanzi</a> · por <a href="https://github.com/zgc37359-lang">@zgc37359-lang</a> · v2</li>
<li><a href="../../pets/warden-codex--jorge-cuevas90003">Warden Codex</a> · por <a href="https://github.com/Jorge-Cuevas90003">@Jorge-Cuevas90003</a> · v2</li>
<li><a href="../../pets/yier--gbn666">Yi Er</a> · por <a href="https://github.com/gbn666">@gbn666</a> · v1</li>
<li><a href="../../pets/yume-boundary--andy-meow">Yume</a> · por @andy-meow · v1</li>
<li><a href="../../pets/yuzubou--keseras34938976">Yuzubou</a> · por <a href="https://github.com/Keseras34938976">@Keseras34938976</a> · v1</li>
<li><a href="../../pets/gudong--rank">咕咚</a> · por @Rank · v2</li>
<li><a href="../../pets/liubao--killyer">榴宝</a> · por @killyer · v2</li>
<li><a href="../../pets/sprig-donkey--legeling">花信小驴</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/feibi--vanfff">菲比</a> · por @vanfff · v1</li>
<li><a href="../../pets/kun-dreamer--legeling">骑鲲梦蝶</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
</ul>

### Mascotas

<ul>
<li><a href="../../pets/aemeath-mini--cunuo">Aemeath Mini</a> · por <a href="https://github.com/cuNuo">@cuNuo</a> · v1</li>
<li><a href="../../pets/apu--xchangee">Apu</a> · por <a href="https://github.com/xchangee">@xchangee</a> · v1</li>
<li><a href="../../pets/bearisbug--huanghan">bearisbug</a> · por <a href="https://github.com/hanhuang22">@hanhuang22</a> · v2</li>
<li><a href="../../pets/capoo--lan-kehan">Bugcat Capoo</a> · por <a href="https://github.com/lan-kehan">@lan-kehan</a> · v1</li>
<li><a href="../../pets/cinnamoroll--zhou-jianwen">Cinnamoroll</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/claude--xiangking">Claude</a> · por <a href="https://github.com/xiangking">@xiangking</a> · v1</li>
<li><a href="../../pets/clawd--godxxy1229">Clawd</a> · por <a href="https://github.com/godxxy1229">@godxxy1229</a> · v2</li>
<li><a href="../../pets/dafeiyu--ethan-wang-dev">DaFeiYu</a> · por <a href="https://github.com/Ethan-Wang-dev">@Ethan-Wang-dev</a> · v1</li>
<li><a href="../../pets/twinkle-twinkle--twinkletwinkle">Dashun&#39;s Twinkle Twinkle</a> · por @twinkletwinkle · v1</li>
<li><a href="../../pets/riceball-maid--qishichuan">DeepSeek钢盆饭团</a> · por <a href="https://github.com/qishichuan">@qishichuan</a> · v2</li>
<li><a href="../../pets/diaoyi-baobao--d1a0y1bb">Diaoyi Baobao</a> · por <a href="https://github.com/D1a0y1bb">@D1a0y1bb</a> · v1</li>
<li><a href="../../pets/doubao--lyu">Doubao</a> · por <a href="https://github.com/nagi-hikaru">@nagi-hikaru</a> · v2</li>
<li><a href="../../pets/doubao-app-avatar--wynn">Doubao App Avatar</a> · por <a href="https://github.com/zhou-jianwen">@wynn</a> · v2</li>
<li><a href="../../pets/doubao-ivory-cardigan--wynn">Doubao Ivory Cardigan</a> · por <a href="https://github.com/zhou-jianwen">@wynn</a> · v2</li>
<li><a href="../../pets/gpt-muse--opask">GPT-muse</a> · por @opask · v1</li>
<li><a href="../../pets/gpt-dragon-girl--tenghuan123">GPT龙娘</a> · por <a href="https://github.com/tenghuan123">@tenghuan123</a> · v2</li>
<li><a href="../../pets/doubao-halloween--wynn">Halloween Doubao</a> · por <a href="https://github.com/zhou-jianwen">@wynn</a> · v2</li>
<li><a href="../../pets/hello-kitty--zhou-jianwen">Hello Kitty</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/lulu--yogazz">Lulu</a> · por <a href="https://github.com/YoGazz">@YoGazz</a> · v1</li>
<li><a href="../../pets/my-melody--zhou-jianwen">My Melody</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/qoduck--zhoujianwen">Qoduck</a> · por @wynn · v1</li>
<li><a href="../../pets/saki--rookie-09">Saki</a> · por <a href="https://github.com/rookie-09">@rookie-09</a> · v1</li>
<li><a href="../../pets/serge-le-lapin--legeling">Serge le Lapin</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/sleepwing--lttxzmj">Sleepwing</a> · por <a href="https://github.com/lttxzmj">@lttxzmj</a> · v2</li>
<li><a href="../../pets/wally--wally025">Wally</a> · por <a href="https://github.com/wally025">@wally025</a> · v1</li>
<li><a href="../../pets/workbuddy--wynn">WorkBuddy</a> · por @wynn · v2</li>
<li><a href="../../pets/zhengyin--noonwake">Zhengyin</a> · por <a href="https://pets.usefulmint.com/?utm_source=awesome_codex_pet&utm_medium=directory&utm_campaign=founding_five&utm_content=zhengyin_listing">@noonwake-ai</a> · v2</li>
<li><a href="../../pets/yier--shyboy429">一二</a> · por <a href="https://github.com/shyboy429">@shyboy429</a> · v2</li>
<li><a href="../../pets/happynailong--aquaxyy">大笑奶龙</a> · por @aquaxyy · v1</li>
<li><a href="../../pets/lan-blossom--legeling">小蓝花</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/bubu-codebrew-bear--xxhh0822">布布</a> · por <a href="https://github.com/xxhh0822">@xxhh0822</a> · v2</li>
<li><a href="../../pets/meituan-kangaroo--xiaoyu0103">美团袋鼠</a> · por <a href="https://github.com/xiaoYu0103">@xiaoYu0103</a> · v2</li>
</ul>

### Animales

<ul>
<li><a href="../../pets/becky--natewanggg">Becky</a> · por <a href="https://github.com/NateWanggg">@NateWanggg</a> · v1</li>
<li><a href="../../pets/bubu--gbn666">Bubu</a> · por <a href="https://github.com/gbn666">@gbn666</a> · v1</li>
<li><a href="../../pets/corgi-companion--cxian0928-afk">Corgi Companion</a> · por <a href="https://github.com/cxian0928-afk">@cxian0928-afk</a> · v1</li>
<li><a href="../../pets/desk-otter--zihualiu1997">Desk Otter</a> · por <a href="https://github.com/zihualiu1997">@zihualiu1997</a> · v1</li>
<li><a href="../../pets/diandian--lllucasxu">Diandian</a> · por <a href="https://github.com/LLLucasXU">@LLLucasXU</a> · v1</li>
<li><a href="../../pets/dudu-bubu--clembuilds">Dudu &amp; Bubu</a> · por @clembuilds · v1</li>
<li><a href="../../pets/ella-wave--sehjk">Ella Wave</a> · por @sehjk · v1</li>
<li><a href="../../pets/fleta--natewanggg">Fleta</a> · por <a href="https://github.com/NateWanggg">@NateWanggg</a> · v1</li>
<li><a href="../../pets/frankie--aygunvarol">Frankie</a> · por <a href="https://github.com/AygunVarol">@AygunVarol</a> · v1</li>
<li><a href="../../pets/iridescent-butterfly--taufikly">Iridescent Butterfly</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v2</li>
<li><a href="../../pets/jiji--yena">Jiji</a> · por @yena · v1</li>
<li><a href="../../pets/kiko--untko">Kiko</a> · por <a href="https://github.com/untko">@untko</a> · v2</li>
<li><a href="../../pets/kimoju--andiac">Kimoju</a> · por @andiac · v2</li>
<li><a href="../../pets/yeji--gwyntoria">KKengEE</a> · por <a href="https://github.com/gwyntoria">@gwyntoria</a> · v2</li>
<li><a href="../../pets/klein-meow--hirree">Klein meow</a> · por <a href="https://github.com/Hirree">@Hirree</a> · v2</li>
<li><a href="../../pets/lil-swole--gg0805">Lil Swole</a> · por <a href="https://github.com/gg0805">@gg0805</a> · v2</li>
<li><a href="../../pets/lia--gwyntoria">LiLi</a> · por <a href="https://github.com/gwyntoria">@gwyntoria</a> · v2</li>
<li><a href="../../pets/ling-xiaomang--zhou-jianwen">Ling Xiaomang</a> · por <a href="https://github.com/zhou-jianwen">@zhou-jianwen</a> · v2</li>
<li><a href="../../pets/little-sheep--mingdong">Little Sheep</a> · por @MingDong · v1</li>
<li><a href="../../pets/mai--dwdestiny">Mai</a> · por <a href="https://github.com/DwDestiny">@DwDestiny</a> · v1</li>
<li><a href="../../pets/medieval-hare--taufikly">Medieval Hare</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v1</li>
<li><a href="../../pets/mellow-duck--sally-entr">Mellow Duck</a> · por @sally-entr · v1</li>
<li><a href="../../pets/mimi--spacebody">Mimi</a> · por <a href="https://github.com/Spacebody">@Spacebody</a> · v1</li>
<li><a href="../../pets/moomew-coder-cat--ping">MooMew Coder</a> · por @ping · v1</li>
<li><a href="../../pets/yuna--gwyntoria">NAong</a> · por <a href="https://github.com/gwyntoria">@gwyntoria</a> · v2</li>
<li><a href="../../pets/orca--zhou-jianwen">ORCA</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/panda--jason-bai">Panda</a> · por <a href="https://github.com/Jason-Bai">@Jason-Bai</a> · v1</li>
<li><a href="../../pets/pinwheel-cat--nightshift-otter-studio">Pinwheel Cat</a> · por <a href="https://8587143053055.gumroad.com/l/eyovdw">@nightshift-otter-studio</a> · v2</li>
<li><a href="../../pets/pixel-duck--flamurmaliqi">Pixel Duck</a> · por <a href="https://github.com/FlamurMaliqi">@FlamurMaliqi</a> · v1</li>
<li><a href="../../pets/point-fox--legeling">Point Fox</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/rook--klubbyte">Rook</a> · por @klubbyte · v1</li>
<li><a href="../../pets/chaeryeong--gwyntoria">RyeoWoo</a> · por <a href="https://github.com/gwyntoria">@gwyntoria</a> · v2</li>
<li><a href="../../pets/ryujin--gwyntoria">RyuJJi</a> · por <a href="https://github.com/gwyntoria">@gwyntoria</a> · v2</li>
<li><a href="../../pets/miu-meo--lemon-z">SalaryCat</a> · por @lemon-z · v2</li>
<li><a href="../../pets/salary-cat--zuochunjie">SalaryCat</a> · por <a href="https://github.com/Zuochunjie">@Zuochunjie</a> · v2</li>
<li><a href="../../pets/shaun--ryde-play">Shaun the Sheep</a> · por <a href="https://github.com/RYDE-PLAY">@RYDE-PLAY</a> · v2</li>
<li><a href="../../pets/songsong--zhou-jianwen">Songsong</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/sunny-retriever--legeling">Sunny Retriever</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/swallow-avatar--zhou-jianwen">Swallow Avatar</a> · por <a href="https://github.com/zhou-jianwen">@zhou-jianwen</a> · v2</li>
<li><a href="../../pets/tabby-cat--zhou-jianwen">Tabby Cat</a> · por <a href="https://github.com/zhou-jianwen">@zhou-jianwen</a> · v2</li>
<li><a href="../../pets/teddy--danieloleary">Teddy 5.0</a> · por <a href="https://github.com/danieloleary">@danieloleary</a> · v2</li>
<li><a href="../../pets/tian-hua-hua--d1a0y1bb">Tian Hua Hua</a> · por <a href="https://github.com/D1a0y1bb">@D1a0y1bb</a> · v1</li>
<li><a href="../../pets/usachi--jack">乌萨奇</a> · por @jack · v1</li>
<li><a href="../../pets/yuanbao--legeling">元宝</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/liuboer--legeling">刘波儿</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/kekabu--legeling">可卡布</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/dai-dai-nai-you--1wphantom">呆呆奶油</a> · por @1wphantom · v2</li>
<li><a href="../../pets/guaji--jay1023cn">呱叽</a> · por @jay1023cn · v2</li>
<li><a href="../../pets/tuantuan--jbbom">团团</a> · por <a href="https://github.com/JbBom">@JbBom</a> · v1</li>
<li><a href="../../pets/duodong--froggie">多栋</a> · por @froggie · v1</li>
<li><a href="../../pets/naiwa--sandytruant">奶蛙</a> · por <a href="https://github.com/sandytruant">@sandytruant</a> · v2</li>
<li><a href="../../pets/xiaoba-cat--jack">小八猫</a> · por @jack · v1</li>
<li><a href="../../pets/xiao-gong-gong--legeling">小公公</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/xiaomai--brian-3">小麦 XiaoMai</a> · por @brian-3 · v2</li>
<li><a href="../../pets/little-black-cat--legeling">小黑猫</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/yaotong--xiamu1936">幺筒</a> · por <a href="https://github.com/xiamu1936">@xiamu1936</a> · v2</li>
<li><a href="../../pets/koukou-penguin--hoody">扣扣企鹅</a> · por @hoody · v2</li>
<li><a href="../../pets/capybara-lulu--jiushu">水豚噜噜</a> · por @jiushu · v1</li>
<li><a href="../../pets/niumou--jarvis-2">牛哞</a> · por @jarvis-2 · v2</li>
<li><a href="../../pets/gift--legeling">礼物 / Gift</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/rourou--xiamu1936">肉肉</a> · por <a href="https://github.com/xiamu1936">@xiamu1936</a> · v2</li>
<li><a href="../../pets/zichao-xiong--z-kzhang">自嘲熊</a> · por @z-kzhang · v1</li>
<li><a href="../../pets/zichao-xiong--legeling">自嘲熊（毛绒版）</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/cockroach--legeling">蟑螂</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/jiasha-cat--lyu">袈裟猫</a> · por <a href="https://github.com/nagi-hikaru">@nagi-hikaru</a> · v2</li>
<li><a href="../../pets/jinmao--legeling">金毛</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/wucanrou--ch">金渐层（午餐肉）</a> · por <a href="https://github.com/huanchu0213-ui">@huanchu0213-ui</a> · v2</li>
</ul>

### Criaturas fantásticas

<ul>
<li><a href="../../pets/behemoth--kajdrak2">Behemoth</a> · por <a href="https://github.com/Kajdrak2">@Kajdrak2</a> · v2</li>
<li><a href="../../pets/flying-hamster-unicorn--legeling">Flying Hamster Unicorn</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/goblin--rkwap">Goblin</a> · por @rkwap · v1</li>
<li><a href="../../pets/locifer--wynn">Locifer</a> · por @wynn · v2</li>
<li><a href="../../pets/luna-angel-cat--neve">luna_angel cat</a> · por @neve · v2</li>
<li><a href="../../pets/mrs-locifer--wynn">Mrs. Locifer</a> · por @wynn · v2</li>
<li><a href="../../pets/night-neko--netizenxuan">Night Neko</a> · por <a href="https://github.com/netizenXuan">@netizenXuan</a> · v1</li>
<li><a href="../../pets/starcorn--alterhq">Starcorn</a> · por <a href="https://github.com/alterhq">@alterhq</a> · v1</li>
<li><a href="../../pets/xian-xiao-lu--qingyunagi">Xian Xiao Lu</a> · por <a href="https://github.com/qingyunAGI">@qingyunAGI</a> · v1</li>
<li><a href="../../pets/yuanzai--gaming33">Yuanzai</a> · por <a href="https://github.com/Gaming33">@Gaming33</a> · v1</li>
</ul>

### Robots

<ul>
<li><a href="../../pets/ai-pulse--wxy">AI Pulse</a> · por @wxy · v2</li>
<li><a href="../../pets/chispa--giiilberto-nm">Chispa</a> · por @giiilberto-nm · v1</li>
<li><a href="../../pets/codenono--dq02">CodeNoNo</a> · por <a href="https://github.com/Dqd02">@Dqd02</a> · v1</li>
<li><a href="../../pets/crt-monitor--wxy">CRT Monitor</a> · por @wxy · v2</li>
<li><a href="../../pets/elber--legeling">ELBER</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/jarvis-hud--zhou-jianwen">J.A.R.V.I.S. HUD</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/nu-gundam--mzhyui">Nu Gundam</a> · por <a href="https://github.com/mzhyui">@mzhyui</a> · v2</li>
<li><a href="../../pets/workbuddy-robot--wynn">WorkBuddy Robot</a> · por @wynn · v2</li>
<li><a href="../../pets/xiaoda--legeling">小达</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
</ul>

### Avatares humanos

<ul>
<li><a href="../../pets/azuma--tairazuma">Azuma</a> · por @tairazuma · v1</li>
<li><a href="../../pets/jisoo-blossom--jiangzengyuang-jisoo">Jisoo Blossom</a> · por <a href="https://github.com/jiangzengyuang-jisoo">@jiangzengyuang-jisoo</a> · v2</li>
<li><a href="../../pets/tangdouren--carl312">Tangdouren</a> · por <a href="https://github.com/Carl-312">@Carl-312</a> · v1</li>
<li><a href="../../pets/xjt--zhou-jianwen">xjt</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/guga--circus">咕嘎</a> · por @circus · v1</li>
<li><a href="../../pets/fengge--qzl1-stack">峰哥</a> · por <a href="https://github.com/qzl1-stack">@qzl1-stack</a> · v1</li>
<li><a href="../../pets/xuxu-baobao--legeling">旭旭宝宝</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/xiang-an--legeling">翔安</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
</ul>

### Memes

<ul>
<li><a href="../../pets/blob-emoji--taufikly">Blob Emoji</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v2</li>
<li><a href="../../pets/chef-kitten--taufikly">Chef Kitten</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v2</li>
<li><a href="../../pets/drill-cat--qimi">Drill Cat</a> · por <a href="https://github.com/qishichuan">@qishichuan</a> · v2</li>
<li><a href="../../pets/grass-cow--wynn">Grass Cow</a> · por @wynn · v2</li>
<li><a href="../../pets/hami--tat">Hami</a> · por <a href="https://github.com/TATcc">@TATcc</a> · v2</li>
<li><a href="../../pets/katana-cheems--thankyou-cheems">Katana Cheems</a> · por <a href="https://github.com/Thankyou-Cheems">@Thankyou-Cheems</a> · v1</li>
<li><a href="../../pets/maodie--trahex">Maodie</a> · por <a href="https://github.com/Trahex">@Trahex</a> · v2</li>
<li><a href="../../pets/nyan-cat--taufikly">Nyan Cat</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v2</li>
<li><a href="../../pets/pickle-rick--ryde-play">Pickle Rick</a> · por <a href="https://github.com/RYDE-PLAY">@RYDE-PLAY</a> · v2</li>
<li><a href="../../pets/st-tibo-reset--wynn">St. Tibo Reset</a> · por @wynn · v2</li>
<li><a href="../../pets/wednesday-frog--taufikly">Wednesday Frog</a> · por <a href="https://github.com/taufikly">@taufikly</a> · v2</li>
<li><a href="../../pets/wo-de-dao-dun--yamengzzz">我的刀盾狗</a> · por <a href="https://github.com/YamengZZZ">@YamengZZZ</a> · v2</li>
<li><a href="../../pets/hance-woniu--korn">旱厕蜗牛</a> · por @korn · v2</li>
<li><a href="../../pets/liang-sheng--zhada2003-gif">梁圣</a> · por <a href="https://github.com/zhada2003-gif">@zhada2003-gif</a> · v1</li>
<li><a href="../../pets/niulai--legeling">牛来</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/niulaima--ryde-play">牛来妈</a> · por <a href="https://github.com/RYDE-PLAY">@RYDE-PLAY</a> · v2</li>
<li><a href="../../pets/maodie--octane0411">耄耋</a> · por <a href="https://github.com/Octane0411">@Octane0411</a> · v2</li>
<li><a href="../../pets/shanshenbu--logan">閃身步</a> · por <a href="https://github.com/iml885203">@iml885203</a> · v2</li>
</ul>

### Objetos y accesorios

<ul>
<li><a href="../../pets/potato--legeling">Potato</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/spellbook--seymour">Spellbook</a> · por @seymour · v1</li>
<li><a href="../../pets/tiny-crt--chochou">Tiny CRT</a> · por @chochou · v1</li>
<li><a href="../../pets/kalandra-mirror--legeling">卡兰德的魔镜</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/jarvis--legeling">贾维斯</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
</ul>

### Otros

<ul>
<li><a href="../../pets/agamemnon--kazecreator">Agamemnon</a> · por <a href="https://github.com/kazecreator">@kazecreator</a> · v2</li>
<li><a href="../../pets/cherry-empty-hands--legeling">cherry切粒</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/codex-orb--legeling">codex</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/codex-dragon-girl--orient37">Codex龙娘·居家版</a> · por @orient37 · v2</li>
<li><a href="../../pets/deepseek-girl--legeling">DeepSeek Girl</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/deepseek-whalechan--qimi">DeepSeek Whalechan</a> · por <a href="https://github.com/qishichuan">@qishichuan</a> · v2</li>
<li><a href="../../pets/dfshnni--legeling">dfshnni</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/eeyore-1926--legeling">Eeyore (1926)</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/glep--legeling">Glep</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/golden-lamp--legeling">Golden Lamp</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/gpt-dragon-girl--legeling">GPT Dragon Girl</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/idol--legeling">Idol</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/kamen-rider-zein--legeling">Kamen Rider Zein</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/stitch-lunar-new-year--security-zjt">Lunar New Year Stitch</a> · por <a href="https://github.com/security-zjt">@security-zjt</a> · v1</li>
<li><a href="../../pets/lyla--legeling">LYLA</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/mini--zhou-jianwen">Mini</a> · por <a href="https://github.com/zhou-jianwen">@zhou-jianwen</a> · v2</li>
<li><a href="../../pets/my-little-orange-cat--zhou-jianwen">My Little Orange Cat</a> · por <a href="https://github.com/zhou-jianwen">@zhou-jianwen</a> · v2</li>
<li><a href="../../pets/peach-cat--legeling">Peach Cat</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/sae-itoshi--legeling">Sae Itoshi</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/snoopy--legeling">Snoopy</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/sylas-ravenshade--legeling">Sylas Ravenshade</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/templar-knight--jorge-cuevas90003">Templar Knight</a> · por <a href="https://github.com/Jorge-Cuevas90003">@Jorge-Cuevas90003</a> · v2</li>
<li><a href="../../pets/vodyanitsa--legeling">Vodyanitsa</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/zero-one--zhou-jianwen">Zero One</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/zhuang-zhou--legeling">Zhuang Zhou and Kun</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/march-7th--legeling">三月七</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/qieli--legeling">切莉</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/gege-basketball--legeling">哥哥</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/tang-xiaoseng--legeling">唐小僧</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/marin-kitagawa--legeling">喜多川海梦</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/lumei--legeling">噜妹</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/vyron--legeling">威龙</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/kuromi--legeling">库洛米</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/wo-de-dao-dun--legeling">我的刀盾</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/xingxingren--legeling">星星人</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/bikini-bottom-fish--legeling">比奇堡黄绿鱼居民</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/ace-taffy--legeling">永雏塔菲</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/izumi-konata--legeling">泉此方</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/yanlingji--jorge-cuevas90003">焰灵姬</a> · por <a href="https://github.com/Jorge-Cuevas90003">@Jorge-Cuevas90003</a> · v2</li>
<li><a href="../../pets/yao-true-self-hertz--legeling">瑶-真我赫兹</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/little-v--legeling">电子宠物小v</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/twilight-sparkle--wuye3790">紫悦</a> · por <a href="https://github.com/WuYe3790">@WuYe3790</a> · v2</li>
<li><a href="../../pets/rourou--zhou-jianwen">肉肉</a> · por @zhou-jianwen · v2</li>
<li><a href="../../pets/longying--legeling">胧萤</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/bond-forger--legeling">邦德·福杰</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/anubis--legeling">阿努比斯</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/snow-emperor--legeling">雪皇</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/zero-one-pink-dress--legeling">零一 · 粉裙抱枕</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
<li><a href="../../pets/dont-starve-pigman--legeling">饥荒猪人</a> · por <a href="https://github.com/legeling">@legeling</a> · v2</li>
</ul>

</details>

## Pedir o enviar una mascota

Si falta un personaje, puedes publicar una petición comunitaria gratuita. Para contribuir una mascota, conserva únicamente los tres archivos finales y ejecuta `npm run validate:pr` y `npm run lint` antes de abrir el PR.

- [Codex pet request](https://codexpet.top/es/request)
- [Contribution guide](https://codexpet.top/guide)
- [`.agents/skills/submit-codex-pet`](../../.agents/skills/submit-codex-pet)

## Documentación

- English: [docs/en](../en)
- 简体中文: [docs/zh-CN](../zh-CN)
- 한국어: [docs/ko](../ko)
- 日本語: [docs/ja](../ja)
- Español: [docs/es](../es)

## Licencia

- Código y scripts: [MIT](../../LICENSE)
- Recursos de mascotas y vistas previas generadas: [CC BY-NC 4.0](../../ASSETS-LICENSE.md), unless a pet package states otherwise
