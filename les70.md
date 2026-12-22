# Les 70: Zen-spel

## Welkom! @showdialog

Hoe **stil** kun jij zijn? In dit spel win je niet door snel te zijn, maar door **rustig** te zijn. 🧘

Houd je micro:bit zo stil als je kunt. Zolang je rustig bent, verschijnen er steeds meer **sterretjes**, en krijg je **punten**. Beweeg je te veel? **Bzzz!** Dan begin je opnieuw.

**Dit heb je nodig:** je micro:bit, de USB-kabel en het **batterijpakje**. En een rustig plekje om te zitten.

## 💡 Wat is zen? @showdialog

**Zen** betekent: helemaal **rustig** zijn, van binnen en van buiten. 🌿

Mensen die **mediteren** zitten heel stil en ademen langzaam. Ze letten alleen op hun adem. Dat maakt je hoofd rustig, net als een meer zonder golfjes.

Stilzitten lijkt makkelijk, maar probeer het maar eens! Je **hart** klopt, je **adem** gaat op en neer, je vingers trillen een heel klein beetje. Je micro:bit gaat dat allemaal voelen.

## 💡 Hoe voelt de micro:bit beweging? @showdialog

In je micro:bit zit een **versnellingsmeter**. Daarin zit een piepklein **gewichtje** aan veertjes. 🪀

Ligt de micro:bit stil? Dan trekt alleen de **zwaartekracht** aan het gewichtje. De **kracht** is dan ongeveer **1000**.

Beweeg je hem, ook maar een beetje? Dan schommelt het gewichtje heen en weer. De kracht wordt even **meer** of **minder** dan 1000.

**Wat:** Je laat de micro:bit steeds de kracht meten. **Waarom:** Zo kan hij voelen of je stil bent.

## Een doosje nu

Maak een variabele **nu**. Sleep ``||variables:stel nu in op 0||`` in ``||basic:de hele tijd||``.

```blocks
let nu = 0
basic.forever(function () {
    nu = 0
})
```

## Meet de versnelling

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **0**.

```blocks
let nu = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.X)
})
```

## Kracht

Klik op **x** en kies **kracht**.

```blocks
let nu = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
})
```

**Wat doet dit blokje?** Het meet hoe hard alles samen aan het gewichtje trekt: zwaartekracht plus jouw beweging.

## 💡 Verschil met de vorige keer @showdialog

Hoe weet je of water stil is? Je kijkt **twee keer**. Is het er precies hetzelfde uit? Dan is het stil. Zijn er golfjes? Dan beweegt het. 🌊

De micro:bit doet hetzelfde. Hij onthoudt de **vorige** meting en vergelijkt die met de meting van **nu**. Hoe groter het **verschil**, hoe meer je beweegt.

Het verschil kan een **min**-getal zijn. Het blok ``||math:absolute waarde van||`` haalt de min weg. Want of het nu meer of minder is: bewogen is bewogen!

## Een doosje vorige

Maak een variabele **vorige**. Sleep ``||variables:stel vorige in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let vorige = 0
let nu = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
})
```

## De eerste meting

Klik met de **rechtermuisknop** op ``||input:versnelling (mg) kracht||`` en kies **Dupliceren**. Sleep de kopie op de **0** van ``||variables:stel vorige in op||``.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
})
```

**Waarom?** Zo heeft de micro:bit meteen bij het begin een **vorige** meting om mee te vergelijken.

## Een doosje verschil

Maak een variabele **verschil**. Sleep ``||variables:stel verschil in op 0||`` in ``||basic:de hele tijd||``, onder ``||variables:stel nu in op||``.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = 0
})
```

## Zonder min

Klik op ``||math:Rekenen||`` en sleep ``||math:absolute waarde van||`` op de **0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(0)
})
```

## Min

Sleep ``||math:0 - 0||`` in ``||math:absolute waarde van||``.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(0 - 0)
})
```

## Nu min vorige

Sleep ``||variables:nu||`` op de **eerste 0** en ``||variables:vorige||`` op de **tweede 0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
})
```

**Wat staat er nu?** _Verschil is: nu min vorige, zonder min._

## Nu wordt vorige

Sleep ``||variables:stel vorige in op 0||`` onder ``||variables:stel verschil in op||``. Sleep ``||variables:nu||`` op de **0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
})
```

**Waarom?** De meting van **nu** is bij de volgende ronde de **vorige**. Net als vandaag, dat morgen gisteren is. 📅

## Laat het verschil zien

Sleep ``||basic:toon nummer||`` onderaan in ``||basic:de hele tijd||``. Sleep ``||variables:verschil||`` op de **0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    basic.showNumber(verschil)
})
```

## Probeer het

Kijk naar de micro:bit op het scherm. Hij laat **0** zien: hij ligt doodstil.

Beweeg je **muis** nu snel van het midden naar een **hoek** van de micro:bit. Springt het getal omhoog? Zo bootst de simulator een schok na. 💥

## 🧩 Nu: Meten hoe stil jij bent @showdialog

**Wat:** Je meet het verschil op je **echte** micro:bit: op tafel, in je hand, en als je een beetje beweegt.

**Waarom:** Daarmee kies je een **drempel**: de grens tussen _stil_ en _bewogen_. Elke micro:bit en elke hand is anders. Daarom meet je eerst zelf!

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Sluit daarna het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: op tafel

Leg de micro:bit op tafel en raak hem niet aan. Welke getallen zie je? Waarschijnlijk heel klein, zoals **4** of **10**.

**Waarom niet precies 0?** Elke meting trilt een heel klein beetje. Dat heet **ruis**: net als zacht geruis op de radio.

## Meet: zo stil als je kunt

Pak hem op met twee handen. Houd hem zo **stil** als je kan, en adem rustig. Schrijf het **hoogste** getal op, bijvoorbeeld **30**.

## Meet: een klein beetje bewegen

Beweeg je handen nu een **klein beetje**, alsof je een vlieg wegjaagt. Schrijf het getal op, bijvoorbeeld **150**.

## 💡 Een drempel kiezen @showdialog

Stel: stil was **30**, een beetje bewegen was **150**. Kies een getal **ertussenin**, bijvoorbeeld **60**. 🎯

Is het verschil **kleiner** dan 60? Dan ben je stil. Groter? Dan heb je bewogen.

Een **lage** drempel maakt het spel **moeilijk**: dan moet je heel stil zijn. Een **hoge** drempel maakt het **makkelijk**.

**Wat:** Je maakt het spel: stil zijn geeft punten en sterretjes. **Waarom:** Zo zie je hoe lang je al zen bent.

## Het getal weg

Sleep ``||basic:toon nummer||`` naar de **prullenbak**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
})
```

## Stil of niet?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` onderaan in ``||basic:de hele tijd||``.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (true) {
    } else {
    }
})
```

## Kleiner dan

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (0 < 0) {
    } else {
    }
})
```

## Het verschil

Sleep ``||variables:verschil||`` op de **eerste 0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 0) {
    } else {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **60**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
    } else {
    }
})
```

**Wat staat er nu?** _Als het verschil kleiner is dan 60..._ Dus: als je **stil** bent.

## Een punt

Maak een variabele **punten**. Sleep ``||variables:verander punten met 1||`` in het **dan**-gat.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
    } else {
    }
})
```

## Een sterretje

Klik op ``||led:Led||`` en sleep ``||led:teken x 0 y 0||`` onder de punt.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(0, 0)
    } else {
    }
})
```

## Ergens

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **x**. Verander de **10** in een **4**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), 0)
    } else {
    }
})
```

## Overal

Dupliceer ``||math:kies willekeurig 0 tot 4||`` en sleep de kopie op de **y**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
    }
})
```

**Wat doet dit?** Bij elke rustige tel gaat er een sterretje aan op een **willekeurige** plek. Zo groeit er langzaam een **sterrenhemel**. ✨

## Rustig aan

Sleep ``||basic:pauzeer (ms) 100||`` helemaal onderaan in ``||basic:de hele tijd||``. Typ **200**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
    }
    basic.pause(200)
})
```

**Waarom?** De micro:bit meet nu **5 keer per seconde**. Dus **5 punten** is **1 seconde** stil.

## Probeer het

Kijk naar de micro:bit op het scherm. Komen er langzaam sterretjes bij? ✨

Beweeg je muis snel naar een **hoek**. Gebeurt er iets? Nog niet: dat bouw je nu!

## 🧩 Nu: Bzzz, opnieuw! @showdialog

**Wat:** Beweeg je te veel? Dan worden je punten **0**, gaan de sterretjes uit en hoor je een **zoemer**.

**Waarom:** Anders is het geen spel. 😉 De zoemer klinkt alleen als je al punten **had**. Dan zoemt hij niet de hele tijd als je de micro:bit oppakt.

## Had je punten?

Sleep ``||logic:als dan||`` in het **anders**-gat.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (true) {
        }
    }
    basic.pause(200)
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op **waar**. Klik op **<** en kies **>**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (0 > 0) {
        }
    }
    basic.pause(200)
})
```

## Punten > 0

Sleep ``||variables:punten||`` op de **eerste 0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
        }
    }
    basic.pause(200)
})
```

**Wat staat er nu?** _Als je bewoog, en je punten waren meer dan 0..._

## Punten weg

Sleep ``||variables:stel punten in op 0||`` in dat **als**-blok.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
        }
    }
    basic.pause(200)
})
```

## Sterren uit

Sleep ``||basic:Wis scherm||`` eronder.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
        }
    }
    basic.pause(200)
})
```

## Bzzz

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon||`` eronder. Kies een **heel lage** toon, **1/4** beat en **op de achtergrond**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
            music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
        }
    }
    basic.pause(200)
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Probeer het

Wacht tot er sterretjes zijn. Beweeg je muis dan snel naar een **hoek** van de micro:bit. Gaan de sterren uit en hoor je **bzzz**?

## 💡 Een record @showdialog

Een **record** is je beste score ooit. 🏆

Je maakt een doosje **record**. Na elke meting vraagt de micro:bit: _zijn mijn punten nu **meer** dan het record?_ Zo ja, dan wordt het record zo hoog als je punten.

Met knop **A** kun je je record bekijken. Let op: op A drukken is ook bewegen! Daarna begin je dus weer opnieuw.

## Een doosje record

Maak een variabele **record**. Sleep ``||logic:als dan||`` onder het grote **als**-blok, boven de pauze.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
let record = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
            music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
        }
    }
    if (true) {
    }
    basic.pause(200)
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op **waar**. Klik op **<** en kies **>**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
let record = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
            music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
        }
    }
    if (0 > 0) {
    }
    basic.pause(200)
})
```

## Punten > record

Sleep ``||variables:punten||`` op de **eerste 0** en ``||variables:record||`` op de **tweede 0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
let record = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
            music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
        }
    }
    if (punten > record) {
    }
    basic.pause(200)
})
```

## Nieuw record

Sleep ``||variables:stel record in op 0||`` in het **als**-blok. Sleep ``||variables:punten||`` op de **0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
let record = 0
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
            music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
        }
    }
    if (punten > record) {
        record = punten
    }
    basic.pause(200)
})
```

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
let record = 0
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
            music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
        }
    }
    if (punten > record) {
        record = punten
    }
    basic.pause(200)
})
```

## Laat het record zien

Sleep ``||basic:toon nummer||`` in het knop-A-blok. Sleep ``||variables:record||`` op de **0**.

```blocks
let vorige = input.acceleration(Dimension.Strength)
let nu = 0
let verschil = 0
let punten = 0
let record = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(record)
})
basic.forever(function () {
    nu = input.acceleration(Dimension.Strength)
    verschil = Math.abs(nu - vorige)
    vorige = nu
    if (verschil < 60) {
        punten += 1
        led.plot(randint(0, 4), randint(0, 4))
    } else {
        if (punten > 0) {
            punten = 0
            basic.clearScreen()
            music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
        }
    }
    if (punten > record) {
        record = punten
    }
    basic.pause(200)
})
```

## Probeer het

Wacht een paar seconden en klik dan op **A**. Zie je je record? 🏆

## Speel op je echte micro:bit

Klik op ``|Downloaden|``. Ga lekker zitten, houd de micro:bit met **twee handen** vast en leg je ellebogen op tafel of op je knieën.

Adem rustig in door je **neus** en uit door je **mond**. Hoeveel sterretjes krijg je? 🧘

## Onderzoek: wat helpt?

Probeer een paar manieren. Met je **ogen dicht**. Met je ellebogen **los** in de lucht. Na een **rondje rennen**. Schrijf je record op.

Wanneer ben je het stilst? Raad eerst, test dan! 🔬

**Wist je dat?** Na het rennen klopt je hart sneller en adem je harder. Dat voelt de micro:bit!

## Klaar! @showdialog

Heel goed! Je hebt een spel gemaakt waarin **rust** wint. En je weet nu hoe een versnellingsmeter zelfs je ademhaling voelt. 🧘✨

🔑 **Geheime code: LOTUSBLOEM**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. **Zen-meester:** speel een melodie als je **100** punten hebt (20 seconden stil). Gebruik ``||logic:als||`` punten **=** 100.
2. **Met z'n tweeën:** wie is het langst zen? Speel om de beurt en vergelijk je record. Heb je twee micro:bits? Houd allebei tegelijk een micro:bit vast. Wie het eerst **bzzz** hoort, verliest!
3. Lastig: maak het spel **strenger**. Langzaam kantelen merkt de kracht bijna niet. Meet daarom ook het verschil van ``||input:versnelling (mg) x||`` en tel het op bij je verschil.
