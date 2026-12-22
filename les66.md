# Les 66: 7-secondenspel

## Welkom! @showdialog

Kun jij **7 seconden** voelen, zonder te tellen? Dat is moeilijker dan je denkt! ⏳

Druk op **A**: het scherm wordt leeg en de tijd loopt. Druk op **B** als je denkt dat er **precies 7 seconden** voorbij zijn. De micro:bit laat zien hoeveel **tienden van een seconde** je ernaast zat. **0** is perfect!

En hij onthoudt je **record**.

**Dit heb je nodig:** je micro:bit en de USB-kabel. Een **batterijpakje** is handig, dan kun je hem doorgeven aan een vriend.

## 💡 Hoe meet de micro:bit tijd? @showdialog

In de micro:bit zit een piepklein **kristal** dat heel regelmatig trilt, miljoenen keren per seconde. De micro:bit telt die trillingen. Zo weet hij precies hoeveel tijd er voorbij is. ⏱️

Het blok ``||input:looptijd (ms)||`` is net een **stopwatch** die begint als je micro:bit aangaat. Hij telt in **milliseconden**: **1000** milliseconden is **1 seconde**.

De truc: kijk op de stopwatch bij de **start**, en nog een keer bij het **einde**. Einde **min** start = hoe lang het duurde.

**Wat:** Eerst laat je een **7** zien, en maak je knop A: scherm leeg.

**Waarom:** Met knop A start je straks de tijd.

## Een 7 bij het begin

Sleep ``||basic:toon nummer||`` in ``||basic:bij opstarten||``. Typ een **7**.

```blocks
basic.showNumber(7)
```

**Waarom?** Zo zie je meteen welk spel er op je micro:bit staat.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
})
```

## Scherm leeg

Sleep ``||basic:Wis scherm||`` in het knop-A-blok. Je vindt hem bij ``||basic:Basis||`` onder **meer**.

```blocks
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
})
```

**Waarom leeg?** Een leeg scherm geeft je geen hints. Je moet de tijd echt **voelen**.

## 💡 Wat is een variabele? @showdialog

Een **variabele** is een **doosje met een naam erop**. Je stopt er iets in en later kijk je wat erin zit. 📦

Jij maakt een doosje **start**. Daarin bewaar je hoe laat het was op de stopwatch toen je op **A** drukte.

![Een doosje met het naamkaartje diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Typ **start** en klik op **Ok**.

```blocks
let start = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
})
```

## Iets in het doosje

Sleep ``||variables:stel start in op 0||`` in het knop-A-blok, **onder** ``||basic:Wis scherm||``.

```blocks
let start = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = 0
})
```

## Kijk op de stopwatch

Klik op ``||input:Invoer||`` en dan op **meer**. Sleep ``||input:looptijd (ms)||`` op de **0**.

```blocks
let start = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
```

**Wat doet dit blokje?** Op het moment dat je op A drukt, schrijft de micro:bit de stand van zijn stopwatch in het doosje **start**. Bijvoorbeeld **12500**.

## Probeer het

Zie je de **7** op de micro:bit op het scherm? Klik op knop **A**.

Wordt het scherm leeg? Dan loopt je tijd! 🏃

## 🧩 Nu: Hoe lang was het? @showdialog

**Wat:** Met knop B reken je uit hoeveel milliseconden er voorbij zijn: **nu min start**.

**Waarom:** Dan weet je hoe lang jij dacht dat 7 seconden duren.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** en kies **B**.

```blocks
let start = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
})
```

## Een doosje voor de tijd

Maak nog een variabele: **tijd**. Sleep ``||variables:stel tijd in op 0||`` in het knop-B-blok.

```blocks
let start = 0
let tijd = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = 0
})
```

**Let op:** kies met het pijltje **tijd**, niet start.

## Min

Klik op ``||math:Rekenen||`` en sleep ``||math:0 - 0||`` op de **0** van ``||variables:stel tijd in op||``.

```blocks
let start = 0
let tijd = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = 0 - 0
})
```

## De stopwatch nu

Sleep ``||input:looptijd (ms)||`` op de **eerste 0**.

```blocks
let start = 0
let tijd = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - 0
})
```

## Min de start

Sleep ``||variables:start||`` uit ``||variables:Variabelen||`` op de **tweede 0**.

```blocks
let start = 0
let tijd = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
})
```

**Wat staat er nu?** _Tijd is de stopwatch nu, min de stopwatch bij de start._ Stopwatch nu **19300**, start **12500**: dan is tijd **6800**.

## Laat de tijd zien

Sleep ``||basic:toon nummer||`` in het knop-B-blok, onder ``||variables:stel tijd in op||``.

```blocks
let start = 0
let tijd = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    basic.showNumber(0)
})
```

## Het doosje tijd

Sleep ``||variables:tijd||`` op de **0** van ``||basic:toon nummer||``.

```blocks
let start = 0
let tijd = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
})
```

## Probeer het

Klik op **A** op de micro:bit op het scherm. Wacht. Klik op **B** als je denkt dat het 7 seconden zijn.

Er komt een groot getal voorbij, bijvoorbeeld **6874**. Dat is **6874 milliseconden**: bijna 7 seconden! 🔢

## 💡 De klok in je hoofd @showdialog

Jij hebt geen echte klok in je hoofd. Je **hersenen** schatten de tijd. En dat gaat vaak mis! 🧠

Als je iets **leuk** vindt, vliegt de tijd. Moet je **wachten**, dan kruipt hij. Ben je **zenuwachtig**, dan druk je vaak te vroeg.

Mensen tellen daarom: _eenentwintig, tweeëntwintig..._ Elk woord duurt ongeveer een seconde. Maar in dit spel is tellen **verboden**!

## 💡 Hoe ver ernaast? @showdialog

Het doel is **7000** milliseconden. Was je tijd **6874**? Dan zat je **126** ernaast, te vroeg. Was het **7300**? Dan zat je **300** ernaast, te laat.

Te vroeg geeft een getal met een **min** ervoor: 6874 - 7000 = **-126**. Het blok ``||math:absolute waarde van||`` haalt die min weg. Net als de afstand tussen twee huizen: die is nooit min. 🏠↔️🏠

**Wat:** Je rekent uit hoeveel je ernaast zat. **Waarom:** Hoe kleiner dat getal, hoe beter je speelt.

## Een doosje verschil

Maak een variabele **verschil**. Sleep ``||variables:stel verschil in op 0||`` onder ``||variables:stel tijd in op||``.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = 0
    basic.showNumber(tijd)
})
```

## Zonder min

Klik op ``||math:Rekenen||`` en sleep ``||math:absolute waarde van||`` op de **0** van ``||variables:stel verschil in op||``.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(0)
    basic.showNumber(tijd)
})
```

## Tijd min 7000

Sleep ``||math:0 - 0||`` in ``||math:absolute waarde van||``.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(0 - 0)
    basic.showNumber(tijd)
})
```

## Jouw tijd

Sleep ``||variables:tijd||`` op de **eerste 0** van het min-blok.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 0)
    basic.showNumber(tijd)
})
```

## Het doel

Typ op de **tweede 0** het getal **7000**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    basic.showNumber(tijd)
})
```

## 🧩 Nu: In tienden @showdialog

**Wat:** Je maakt van milliseconden **tienden van een seconde**: delen door **100**, en dan afronden.

**Waarom:** **126** ernaast leest lastig. **1** tiende ernaast leest makkelijk. En het past op het scherm zonder te scrollen.

Een **tiende** seconde is ongeveer zo lang als één keer met je ogen knipperen. 👀

## Nog een keer verschil

Sleep nog een ``||variables:stel verschil in op 0||`` **onder** de eerste.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = 0
    basic.showNumber(tijd)
})
```

## Afronden

Sleep ``||math:afronden||`` uit ``||math:Rekenen||`` op de **0**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(0)
    basic.showNumber(tijd)
})
```

**Wat doet dit blokje?** Het maakt er een heel getal van, zonder komma. **1,26** wordt **1**.

## Delen

Sleep ``||math:0 ÷ 0||`` in ``||math:afronden||``.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(0 / 0)
    basic.showNumber(tijd)
})
```

## Verschil gedeeld door

Sleep ``||variables:verschil||`` op de **eerste 0** van het deel-blok.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 0)
    basic.showNumber(tijd)
})
```

## Door 100

Typ op de **tweede 0** het getal **100**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(tijd)
})
```

**Wat staat er nu?** _Verschil wordt: verschil gedeeld door 100, afgerond._ Dus **126** wordt **1**.

## Laat het verschil zien

Klik in ``||basic:toon nummer||`` op het pijltje bij **tijd** en kies **verschil**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
})
```

## Probeer het

Klik op **A**, wacht, en klik op **B** als je denkt dat het 7 seconden zijn. Niet tellen!

Zie je een klein getal, zoals **2**? Dan zat je 2 tienden ernaast. Een **0** is **perfect**! 🎯

## 💡 Een record bijhouden @showdialog

Een **record** is je beste score ooit. Hier is lager beter, net als bij golf. ⛳

Je maakt een doosje **beste**. Daar stop je eerst een heel slecht getal in: **99**. Je eerste poging is dan altijd beter.

Na elke poging vraagt de micro:bit: _is verschil kleiner dan beste?_ Zo ja, dan wordt verschil je nieuwe beste.

## Een doosje beste

Maak een variabele **beste**. Sleep ``||variables:stel beste in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 0
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
})
```

## Slecht beginnen

Typ in ``||variables:stel beste in op 0||`` het getal **99**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
})
```

## Een vraag stellen

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in het knop-B-blok, **onder** ``||basic:toon nummer||``.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (true) {
    }
})
```

## Kleiner dan

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (0 < 0) {
    }
})
```

## Verschil kleiner dan...

Sleep ``||variables:verschil||`` op de **eerste 0**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < 0) {
    }
})
```

## ...beste?

Sleep ``||variables:beste||`` op de **tweede 0**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < beste) {
    }
})
```

## Nieuw record

Sleep ``||variables:stel beste in op 0||`` in het **als**-blok.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < beste) {
        beste = 0
    }
})
```

## Verschil wordt beste

Sleep ``||variables:verschil||`` op de **0** van ``||variables:stel beste in op||``.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < beste) {
        beste = verschil
    }
})
```

## Een feestje

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` onder ``||variables:stel beste in op||``. Kies **opstarten** en **op de achtergrond**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < beste) {
        beste = verschil
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## 🧩 Nu: Je record bekijken @showdialog

**Wat:** Met **A+B** laat de micro:bit je record zien.

**Waarom:** Zo kun je opscheppen over je beste poging. 😎

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** en kies **A+B**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < beste) {
        beste = verschil
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.AB, function () {
})
```

## Laat het record zien

Sleep ``||basic:toon nummer||`` in het A+B-blok.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < beste) {
        beste = verschil
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(0)
})
```

## Het doosje beste

Sleep ``||variables:beste||`` op de **0**.

```blocks
let start = 0
let tijd = 0
let verschil = 0
let beste = 99
basic.showNumber(7)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    start = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    tijd = input.runningTime() - start
    verschil = Math.abs(tijd - 7000)
    verschil = Math.round(verschil / 100)
    basic.showNumber(verschil)
    if (verschil < beste) {
        beste = verschil
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(beste)
})
```

## Probeer het

Speel twee keer met **A** en **B**. Hoor je een melodie als je beter bent dan eerst?

Klik dan op de knop **A+B** op de micro:bit op het scherm. Zie je je record? 🏆

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Heb je een batterijpakje? Sluit dat aan, dan kun je hem doorgeven.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Speel zonder tellen

Druk op **A**, kijk de andere kant op en druk op **B** als je denkt dat het 7 seconden zijn. Niet tellen, niet knikken, niet tikken met je voet! 🤫

Speel een paar keer. Wat is je beste score?

## Onderzoek: helpt tellen?

Nu ben je een **onderzoeker**. Speel **3 keer zonder** tellen en schrijf de getallen op. Speel dan **3 keer met** tellen: _eenentwintig, tweeëntwintig..._ tot zevenentwintig.

Wanneer zat je er dichter bij? Raad eerst, test dan! 🔬

## Klaar! @showdialog

Knap gedaan! Je hebt een spel gemaakt met een echte **stopwatch**, en je weet nu hoe goed jouw hersenen de tijd kunnen voelen. 🧠⏱️

🔑 **Geheime code: ZANDLOPER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Te vroeg of te laat? Laat na het getal een pijl zien: ``||logic:als||`` tijd kleiner is dan 7000, dan een pijl naar **links** (te vroeg), anders naar **rechts** (te laat).
2. Speel met **twee spelers**: speler 1 speelt, dan speler 2. Wie de kleinste score heeft, wint de ronde. Houd de stand bij op papier, of maak een tweede doosje **beste2**.
3. Lastig: laat de micro:bit bij knop **A** zelf een geheim aantal seconden kiezen met ``||math:kies willekeurig 5 tot 10||``. Laat dat getal even zien en reken dan met dat getal × 1000 in plaats van 7000.
