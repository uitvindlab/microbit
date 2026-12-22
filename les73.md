# Les 73: Klaplamp

## Welkom! @showdialog

Klap in je handen... en het licht gaat **aan**! 👏 Klap nog een keer: **uit**!

Je maakt een **klaplamp**. De micro:bit luistert met zijn microfoon. Hoort hij een klap, dan gaan alle lampjes aan of uit.

**Wat heb je nodig?** Een **micro:bit V2**: alleen die heeft een **microfoon**. En de USB-kabel of het batterijpakje.

## 💡 Hoe hoort de micro:bit een klap? @showdialog

Geluid is lucht die **trilt**. Klap je in je handen, dan duw je de lucht in één keer hard weg. Die trilling vliegt door de kamer naar je oren. 👂

Op de voorkant van de micro:bit V2 zit naast het logo een **piepklein gaatje**. Daarachter zit de **microfoon**. Die voelt de trillingen ook.

``||input:geluidsniveau||`` geeft een getal: **0** is doodstil en **255** is heel hard. Een klap is heel **kort**, maar heel **hard**.

**Wat:** Eerst meet je hoe hard het in jouw kamer is.

**Waarom:** Elke kamer klinkt anders. Met je metingen kies je straks wanneer de lamp moet schakelen.

## Laat een getal zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet het geluid

Klik op ``||input:Invoer||`` en sleep ``||input:geluidsniveau||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.soundLevel())
})
```

**Wat doet dit blokje?** De micro:bit luistert steeds hoe hard het is, en laat dat getal zien.

## Probeer het

Bij de micro:bit op het scherm staat nu een schuifje met een **microfoontje**. Sleep het omhoog en omlaag. Verandert het getal mee? 🎤

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Zie je naast het logo een klein **lampje** branden? Dat betekent: de microfoon luistert.

## Meet: stil

Wees even **heel stil**. Welk getal zie je het meest? Schrijf het op. Dit is je **stil-getal**, bijvoorbeeld **30**.

## Meet: praten

Praat nu **gewoon** tegen de micro:bit, of zet zachte muziek aan. Welk getal zie je ongeveer? Schrijf het op. Dit is je **praat-getal**, bijvoorbeeld **90**.

**Tip:** een klap is zo kort, dat je hem bijna niet kunt zien. Dat geeft niet. Een klap is bijna altijd **harder** dan praten.

## 💡 Een drempel kiezen @showdialog

De lamp moet schakelen bij een **klap**, maar **niet** als iemand praat.

Daarom kies je een getal **flink boven** je praat-getal. Was praten **90**? Kies dan bijvoorbeeld **150**. Zo'n grens heet een **drempel**.

- Gaat de lamp straks vanzelf aan als iemand praat? Dan is je drempel te **laag**.
- Hoort hij je klap niet? Dan is je drempel te **hoog**.

**Wat:** Je haalt het meetblok weg en vertelt de micro:bit jouw drempel.

**Waarom:** Dan weet hij wanneer een geluid een klap is.

## Het meetblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## De drempel

Klik op ``||input:Invoer||`` en dan op **...meer**. Sleep ``||input:drempelwaarde van geluid luid instellen op||`` in ``||basic:bij opstarten||``.

```blocks
input.setSoundThreshold(SoundThreshold.Loud, 128)
basic.forever(function () {
})
```

## Jouw drempel

Typ op de **128** jouw drempel, bijvoorbeeld **150**.

```blocks
input.setSoundThreshold(SoundThreshold.Loud, 150)
basic.forever(function () {
})
```

**Wat staat er nu?** _Alles harder dan 150 is een **luid** geluid._

## 💡 Waar of onwaar @showdialog

Een lamp is **aan** of **uit**. Er is niks ertussen. 💡

Dat onthoud je in een **variabele**: een doosje met een naam erop. Er zit geen getal in, maar **waar** of **onwaar**. Waar betekent: de lamp is aan. Onwaar: de lamp is uit.

Zo'n doosje met alleen **waar** of **onwaar** heet een **boolean** (zeg: boe-lie-jan). Net als een lichtknopje: het staat altijd **aan** of **uit**.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Je maakt het doosje lamp, en zet het bij het begin op onwaar.

**Waarom:** Als de micro:bit aangaat, is de lamp nog uit.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **lamp** en klik op **Ok**.

```blocks
let lamp = 0
input.setSoundThreshold(SoundThreshold.Loud, 150)
basic.forever(function () {
})
```

## Bij het begin

Sleep ``||variables:stel lamp in op 0||`` in ``||basic:bij opstarten||``, onder de drempel.

```blocks
let lamp = 0
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = 0
basic.forever(function () {
})
```

## Eerst uit

Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
let lamp = false
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

## 🧩 Nu: Klap = knopje omzetten @showdialog

**Wat:** Bij elke klap zet je het lichtknopje om. Uit wordt aan, aan wordt uit.

**Waarom:** Zo doet dezelfde klap de ene keer **aan** en de andere keer **uit**.

## Bij een klap

Klik op ``||input:Invoer||`` en sleep ``||input:bij luid geluid||`` naar het werkveld.

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

**Wat doet dit blok?** Het wacht tot het geluid **harder** wordt dan je drempel. Dan doet het wat erin zit.

## Het knopje omzetten

Sleep ``||variables:stel lamp in op 0||`` in het blok ``||input:bij luid geluid||``. Laat de 0 nog even staan.

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
    lamp = false
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

In de hint staat **onwaar**. Bij jou staat er nog **0**. Dat is goed: die vervang je nu.

## Niet

Sleep ``||logic:niet||`` op de **0**.

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
    lamp = !(true)
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

## Niet lamp

Sleep het ronde blokje ``||variables:lamp||`` **in** het niet-blok.

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
    lamp = !(lamp)
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

**Wat doet dit?** **niet** draait het om: waar wordt onwaar, onwaar wordt waar. Was de lamp uit, dan wordt hij aan. Was hij aan, dan wordt hij uit.

## 🧩 Nu: Licht aan of uit @showdialog

**Wat:** Staat lamp op waar, dan gaan alle lampjes aan. Anders gaan ze uit.

**Waarom:** Het doosje onthoudt het alleen. Nu laat je het ook **zien**.

## Een keuze maken

Sleep ``||logic:als dan anders||`` in ``||input:bij luid geluid||``, **onder** het blok ``||variables:stel lamp in op||``.

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
    lamp = !(lamp)
    if (true) {
    } else {
    }
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

## Staat de lamp aan?

Sleep het ronde blokje ``||variables:lamp||`` op het woord **waar**.

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
    lamp = !(lamp)
    if (lamp) {
    } else {
    }
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

## Licht aan

Sleep ``||basic:toon lichtjes||`` in het **dan**-gat. Klik **alle 25** vakjes aan. 💡

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
    lamp = !(lamp)
    if (lamp) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    } else {
    }
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

## Licht uit

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:Wis scherm||`` in het **anders**-gat.

```blocks
let lamp = false
input.onSound(DetectedSound.Loud, function () {
    lamp = !(lamp)
    if (lamp) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    } else {
        basic.clearScreen()
    }
})
input.setSoundThreshold(SoundThreshold.Loud, 150)
lamp = false
basic.forever(function () {
})
```

## Probeer het

Sleep het schuifje met het **microfoontje** helemaal omhoog, en dan weer omlaag. Gaan de lampjes aan?

Doe het nog een keer: omhoog en omlaag. Gaan ze uit? 👏

## 🧩 Nu: Klappen maar! @showdialog

**Wat:** Je zet de klaplamp op je echte micro:bit en test hem.

**Waarom:** Pas met echte klappen weet je of je drempel goed is.

## Download de klaplamp

Klik op ``|Downloaden|``. Is de micro:bit klaar? Dan zijn alle lampjes uit.

## Klap!

Klap **één keer** hard in je handen, dicht bij de micro:bit. Gaat de lamp aan? Klap nog een keer: uit? 🎉

## Praat-test

Praat nu gewoon tegen de micro:bit. Blijft de lamp zoals hij was? Dan is je drempel goed!

## Drempel bijstellen

Gaat de lamp vanzelf aan of uit door praten? Maak de drempel **hoger**, bijvoorbeeld **180**.

Hoort hij je klap niet? Maak hem **lager**, bijvoorbeeld **120**. Download opnieuw en test weer. Zo doen echte uitvinders het: testen, bijstellen, opnieuw testen.

## Een nachtlampje

Maak je kamer een beetje **donker** en klap. Hoe fel is je klaplamp in het donker? 🌙

## Klaar! @showdialog

Super! Je hebt een lamp gemaakt die luistert naar je **handen**. En je weet nu wat een **boolean** is. 🌟

🔑 **Geheime code: HANDGEKLAP**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Teken een **gloeilamp** in plaats van 25 lampjes.
2. Laat de lamp na **10 seconden** vanzelf uitgaan. Zet ``||basic:pauzeer (ms)||`` met **10000** onder de lampjes, dan ``||basic:Wis scherm||`` en zet lamp weer op **onwaar**.
3. Lastig: maak een **dubbelklap**-lamp, die alleen schakelt bij **twee** klappen vlak na elkaar. Onthoud in een variabele de ``||input:looptijd (ms)||`` van de vorige klap. Is het verschil met nu minder dan **1000**? Dan was het een dubbelklap!
