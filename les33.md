# Les 33: Waterflesalarm

## Welkom! @showdialog

Wie heeft er uit **jouw** waterfles gedronken? Jouw micro:bit weet het! 🕵️

Je plakt de micro:bit op een fles. Kantelt iemand de fles om te drinken, dan telt de micro:bit een **slok** en speelt hij een boevenliedje. Met knop **B** zie je hoeveel slokken er zijn genomen.

**Wat heb je nodig?** Je micro:bit met het **batterijpakje**, een plastic **waterfles met dop**, plakband en twee elastiekjes.

## 💡 Hoe voelt de micro:bit dat hij kantelt? @showdialog

In de micro:bit zit een **versnellingsmeter**. Die voelt de **zwaartekracht**: de aarde trekt altijd alles naar beneden. 🌍

Zo weet de micro:bit welke kant **beneden** is. Hij geeft daar getallen voor:

- staat hij **rechtop**, zoals op een fles: ongeveer **0**
- ligt hij **plat** met het scherm naar het plafond: ongeveer **-1000**

Dat getal heet **z**. Het gaat over de richting van het scherm.

**Wat:** Je laat de micro:bit het getal **z** op het scherm zien.

**Waarom:** Dan weet je straks welk getal bij drinken hoort.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

**Waarom?** Eerst ga je kijken welke getallen de micro:bit geeft. Dan weet je straks wat **drinken** is.

## De versnellingsmeter

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.X))
})
```

## Kies z

Klik in het blokje op **x** en kies **z**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.Z))
})
```

**Wat doet dit?** **z** meet of het scherm naar het plafond, naar de vloer of opzij kijkt.

## Probeer het

Houd je muis in het **midden** van de micro:bit op het scherm. Die ligt dan plat: zie je ongeveer **-1023**?

Beweeg je muis nu naar de **rand**, bijvoorbeeld helemaal naar links. Hij kantelt. Wordt het getal dicht bij **0**?

## 🧩 Nu: Meten op de fles @showdialog

**Wat:** Je doet de micro:bit op de fles en kijkt welke getallen hij geeft.

**Waarom:** Zo weet je welk getal bij staan hoort en welk bij drinken.

**Nodig:** De **waterfles** met dop, het **batterijpakje** en plakband of twee elastiekjes.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: op de fles

Haal de USB-kabel eruit en sluit het **batterijpakje** aan. Draai de **dop** stevig op de fles.

Doe de micro:bit met twee **elastiekjes** of plakband op de fles: **scherm naar buiten**, **logo naar de dop**. Doe het batterijpakje er ook aan.

**Let op:** de micro:bit mag niet nat worden. Plak hem dus niet vlak bij de opening.

## Meet: de fles staat

Zet de fles **rechtop** op tafel. Kijk naar het getal en onthoud het.

Is het dicht bij **0**? Dan klopt het: de micro:bit staat nu rechtop.

## Meet: drinken

Pak de fles vast met de **micro:bit van je af**. Doe alsof je drinkt (met de dop erop!). Kantel de fles naar je mond en houd hem even stil.

Komt er een **min-getal**, zoals **-800**? 🥤

**Zie je een plus-getal?** Dan zit de micro:bit aan de verkeerde kant. Draai de fles om, zodat het scherm van je af kijkt als je drinkt.

## 💡 Een drempel kiezen @showdialog

Rechtop zag je ongeveer **0**. Bij drinken een min-getal, zoals **-800**.

Kies een getal **ertussenin**, bijvoorbeeld **-400**. Dat is je **drempel**: de grens tussen _staan_ en _drinken_.

Min-getallen zijn net als een thermometer in de winter: **-800** is kouder dan **-400**. Dus: kleiner dan -400? Dan wordt er gedronken! 🥶

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**. Je hebt hem niet meer nodig.

```blocks
basic.forever(function () {
})
```

## 💡 Een variabele @showdialog

De micro:bit moet **onthouden** hoeveel slokken er zijn genomen. Dat doe je met een **variabele**.

Een variabele is een **doosje met een naam erop**, met een getal erin. Bij elke slok doe je er 1 bij.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Je maakt een doosje **slokken** dat bij 0 begint.

**Waarom:** Daarin telt de micro:bit straks elke slok.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **slokken** en klik op **Ok**.

```blocks
let slokken = 0
basic.forever(function () {
})
```

## Begin bij 0

Sleep ``||variables:stel slokken in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let slokken = 0
basic.forever(function () {
})
```

## 🧩 Nu: Is de fles schuin? @showdialog

**Wat:** De micro:bit kijkt steeds of z kleiner is dan jouw drempel.

**Waarom:** Een schuine fles betekent: er wordt gedronken.

## Wordt er gedronken?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let slokken = 0
basic.forever(function () {
    if (true) {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let slokken = 0
basic.forever(function () {
    if (0 < 0) {
    }
})
```

## Meet het kantelen

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0**. Kies weer **z**.

```blocks
let slokken = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < 0) {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **-400**. Vergeet het **minteken** niet!

```blocks
let slokken = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
    }
})
```

**Wat staat er nu?** _Als z kleiner is dan -400..._ Dus: als de fles flink gekanteld is.

## 🧩 Nu: Een slok tellen @showdialog

**Wat:** Bij een schuine fles komt er een slok bij en klinkt het boevenliedje.

**Waarom:** Zo hoor je meteen dat iemand uit je fles drinkt.

## Een slok erbij

Sleep ``||variables:verander slokken met 1||`` in het **dan**-gat.

```blocks
let slokken = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
    }
})
```

## Betrapt!

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` onder ``||variables:verander slokken met 1||``. Kies de melodie **boef** en **tot het klaar is**.

```blocks
let slokken = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
        music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). Op het scherm hoor je het via je computer. 🔊

## Probeer het

Houd je muis in het **midden** van de micro:bit op het scherm. Dan ligt hij plat, net alsof je drinkt.

Hoor je het boevenliedje? En dan nog een keer, en nog een keer... 🙉

## 💡 Wachten met terwijl @showdialog

Eén slok duurt een paar seconden. Zolang de fles schuin is, telt de micro:bit steeds weer een slok erbij. Oeps!

Hij moet na een slok **wachten tot de fles weer rechtop staat**. Dat doe je met ``||loops:terwijl||``.

**terwijl** herhaalt zolang iets **waar** is. Net als: _terwijl je nog eet, blijf je aan tafel zitten_. Ben je klaar? Dan mag je van tafel.

**Wat:** Na een slok wacht de micro:bit tot de fles weer rechtop staat.

**Waarom:** Anders telt hij één slok heel vaak.

## Terwijl

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||music:speel melodie||``.

```blocks
let slokken = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
        music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
        while (false) {
        }
    }
})
```

## Nog steeds schuin?

Klik met de **rechtermuisknop** op het blok ``||logic:0 < 0||`` in je ``||logic:als||`` blok en kies **Dupliceren**. Sleep de kopie op het lege vakje van ``||loops:terwijl||``.

```blocks
let slokken = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
        music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
        while (input.acceleration(Dimension.Z) < -400) {
        }
    }
})
```

**Wat staat er nu?** _Terwijl de fles nog schuin is..._

## Even wachten

Sleep ``||basic:pauzeer (ms)||`` **in** de ``||loops:terwijl||`` lus en typ **100**.

```blocks
let slokken = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
        music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
        while (input.acceleration(Dimension.Z) < -400) {
            basic.pause(100)
        }
    }
})
```

**Wat doet dit blokje?** Zolang de fles schuin is, wacht de micro:bit steeds even. Staat de fles weer rechtop? Dan gaat hij verder, en kan de volgende slok komen.

## Probeer het

Houd je muis in het **midden**: je hoort het liedje maar **één keer**.

Beweeg je muis naar de **rand** (fles rechtop) en dan weer naar het **midden** (drinken). Hoor je het liedje opnieuw? 🎵

**Tip:** houd je muis op de micro:bit. Haal je hem weg, dan gaat hij vanzelf weer plat liggen.

## 🧩 Nu: Slokken laten zien @showdialog

**Wat:** Met knop **B** zie je hoeveel slokken er zijn genomen.

**Waarom:** Zo weet je hoeveel er stiekem is gedronken.

## Hoeveel slokken?

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **B**.

```blocks
let slokken = 0
input.onButtonPressed(Button.B, function () {
})
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
        music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
        while (input.acceleration(Dimension.Z) < -400) {
            basic.pause(100)
        }
    }
})
```

## Laat het getal zien

Sleep ``||basic:toon nummer||`` in het blok van knop **B**.

```blocks
let slokken = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(0)
})
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
        music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
        while (input.acceleration(Dimension.Z) < -400) {
            basic.pause(100)
        }
    }
})
```

## Het doosje slokken

Sleep het ronde blokje ``||variables:slokken||`` op de **0** in ``||basic:toon nummer||``.

```blocks
let slokken = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(slokken)
})
basic.forever(function () {
    if (input.acceleration(Dimension.Z) < -400) {
        slokken += 1
        music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
        while (input.acceleration(Dimension.Z) < -400) {
            basic.pause(100)
        }
    }
})
```

## Probeer het

Beweeg je muis een paar keer van de **rand** naar het **midden**. Klik dan op knop **B**. Klopt het aantal slokken?

**Let op:** de micro:bit op het scherm begint plat, dus hij telt meteen al **1** slok. Op de fles gebeurt dat niet: die staat rechtop.

## 🧩 Nu: Je alarm op wacht @showdialog

**Wat:** Je zet het alarm op je echte micro:bit en test het op de fles.

**Waarom:** Pas op de echte fles kun je iemand betrappen.

## Op je echte micro:bit

Doe de micro:bit even van de fles en sluit hem aan met de **USB-kabel**. Klik op ``|Downloaden|``.

Doe hem daarna terug op de fles, met het **batterijpakje**. Scherm naar buiten, logo naar de dop.

## Test het zelf

Zet de fles rechtop. Neem **3 slokken** water: zet de fles na elke slok even terug op tafel.

Hoor je 3 keer het boevenliedje? Druk op **B**. Zie je een **3**? 🎉

**Telt hij niet?** Maak je drempel dichter bij 0, bijvoorbeeld **-300**. **Telt hij te veel?** Maak hem lager, bijvoorbeeld **-600**.

## Op wacht

Druk op het knopje op de **achterkant** van de micro:bit (naast de USB-aansluiting). Dan begint hij opnieuw bij 0.

Laat je fles op tafel staan en ga even weg. Kom je terug? Druk op **B**. Heeft iemand stiekem gedronken? 🕵️

## Klaar! @showdialog

Goed gedaan! Je hebt een echt **waterflesalarm** gebouwd. Niemand drinkt meer ongemerkt uit jouw fles! 🌟

🔑 **Geheime code: SLOKJE**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak met ``||input:wanneer knop A wordt ingedrukt||`` een knop die ``||variables:slokken||`` weer op **0** zet.
2. Laat na het liedje een plaatje zien, zoals het **boze** gezichtje. Tip: zet het met ``||basic:Wis scherm||`` weer uit als de fles rechtop staat.
3. Lastig: stuur bij elke slok met ``||radio:Radio verzend nummer||`` het aantal slokken naar een **tweede micro:bit**. Zo hoor je het alarm ook als je in een andere kamer bent, net als in les 11.
