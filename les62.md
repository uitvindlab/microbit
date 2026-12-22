# Les 62: Touwtrekken

## Welkom! @showdialog

Wie is het snelst? Jullie gaan **touwtrekken** op één micro:bit! 💪

Speler 1 drukt zo snel mogelijk op knop **A**, speler 2 op knop **B**. Een streepje lampjes is de **knoop** in het touw. Wie de knoop helemaal naar **zijn kant** trekt, wint. Schudden = nieuw potje.

**Wat heb je nodig?** Eén micro:bit, de USB-kabel en het **batterijpakje**. En iemand om tegen te spelen.

## 💡 Een variabele voor het touw @showdialog

Bij echt touwtrekken zit er een **knoop** in het midden van het touw. Trek jij harder, dan komt de knoop naar jou toe.

De micro:bit onthoudt waar de knoop is in een **variabele**: een doosje met een naam erop. Ons doosje heet **touw**. Er zit een getal in.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Je maakt het doosje **touw** en zet de knoop in het midden.

**Waarom:** Zo weet de micro:bit straks waar hij de knoop moet tekenen.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **touw** en klik op **Ok**.

```blocks
let touw = 0
```

## Knoop in het midden

Sleep ``||variables:stel touw in op 0||`` in ``||basic:bij opstarten||``. Typ **12**.

```blocks
let touw = 12
```

**Waarom 12?** Het touw heeft **25 plekjes**: van **0** (helemaal bij A) tot **24** (helemaal bij B). Plekje **12** is precies het midden.

## 💡 Een lampje aanwijzen @showdialog

Het scherm heeft **5 rijtjes** van **5 lampjes**. Elk lampje heeft een **adres** met twee getallen:

- **x**: hoe ver naar **rechts** (0 tot 4)
- **y**: hoe ver naar **beneden** (0 tot 4)

Tellen begint bij **0**! Het lampje linksboven is **x 0, y 0**. Het middelste lampje is **x 2, y 2**.

**Wat:** Je tekent de knoop als lampje in de middelste rij.

**Waarom:** Dan zien de spelers waar de knoop is.

## Scherm wissen

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:Wis scherm||`` in ``||basic:de hele tijd||``.

```blocks
let touw = 12
basic.forever(function () {
    basic.clearScreen()
})
```

**Waarom?** Beweegt de knoop, dan moet het **oude** lampje uit. Daarom eerst alles wissen, en dan opnieuw tekenen.

## Een lampje aan

Klik op ``||led:Led||`` en sleep ``||led:teken x y||`` onder ``||basic:Wis scherm||``. Zet **y** op **2**.

```blocks
let touw = 12
basic.forever(function () {
    basic.clearScreen()
    led.plot(0, 2)
})
```

**Wat doet dit blokje?** Het zet één lampje aan. Nu nog lampje **x 0**: helemaal links. Dat gaan we veranderen.

## 💡 Delen door 5 @showdialog

Het touw heeft **25** plekjes, maar het scherm maar **5** kolommen. Hoe past dat?

Je **deelt door 5**. Elke 5 plekjes worden samen **één kolom**:

- plekje 0 tot 4 → kolom **0**
- plekje 10 tot 14 → kolom **2** (het midden)
- plekje 20 tot 24 → kolom **4**

12 gedeeld door 5 is 2,4. De micro:bit gooit het stukje na de komma weg: **kolom 2**. Zo moet je **5 keer** drukken voor één kolom. Dan duurt het spel lang genoeg om spannend te zijn!

## Delen

Klik op ``||math:Rekenen||`` en sleep ``||math:0 / 0||`` (delen) op de **x** van ``||led:teken x y||``.

```blocks
let touw = 12
basic.forever(function () {
    basic.clearScreen()
    led.plot(0 / 0, 2)
})
```

## Het touw erin

Sleep ``||variables:touw||`` op de **eerste 0** van de deelsom. Typ op de **tweede 0** een **5**.

```blocks
let touw = 12
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
})
```

**Wat staat er nu?** _Teken een lampje in kolom touw gedeeld door 5, in rij 2._

## Probeer het

Kijk naar de micro:bit op het scherm. Brandt het **middelste** lampje? Dat is de knoop! 🎯

## 🧩 Nu: Trekken met A en B @showdialog

**Wat:** Knop A trekt de knoop naar links, knop B naar rechts.

**Waarom:** Zo kunnen twee spelers tegen elkaar trekken.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
})
```

## Trek naar links

Sleep ``||variables:verander touw met 1||`` in het knop-A-blok. Typ **-1**.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
})
```

**Wat doet dit blokje?** Het getal in het doosje wordt **1 kleiner**. De knoop schuift een plekje naar **links**, naar speler A.

## Knop B

Klik met de **rechtermuisknop** op het knop-A-blok en kies **Dupliceren**. Kies in de kopie knop **B**.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
})
input.onButtonPressed(Button.B, function () {
    touw += -1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
})
```

**Tip:** de kopie is eerst **grijs**. Twee blokken voor dezelfde knop mag niet. Kies je **B**, dan doet hij weer mee.

## Trek naar rechts

Verander in het knop-B-blok de **-1** in **1**.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
})
input.onButtonPressed(Button.B, function () {
    touw += 1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
})
```

## Probeer het

Klik **3 keer** op knop **A** van de micro:bit op het scherm. Schuift het lampje een kolom naar links?

Klik nu een paar keer op **B**. Komt de knoop terug? ⬅️➡️

## Een dikkere knoop

Klik met de **rechtermuisknop** op ``||led:teken x y||`` en kies **Dupliceren**. Zet de kopie eronder en zet **y** op **1**.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
})
input.onButtonPressed(Button.B, function () {
    touw += 1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
})
```

## Nog een lampje

Maak nog een kopie en zet **y** op **3**.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
})
input.onButtonPressed(Button.B, function () {
    touw += 1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

**Waarom?** Een streepje van 3 lampjes zie je beter dan één lampje, ook als je druk aan het drukken bent.

## 🧩 Nu: Wie wint? @showdialog

**Wat:** Staat het touw op **0**, dan wint A. Staat het op **24**, dan wint B. Je ziet een pijl naar de winnaar en hoort feestmuziek.

**Waarom:** Een spel heeft een einde nodig. Anders trek je tot je armen eraf vallen!

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in het knop-A-blok, **onder** ``||variables:verander touw met -1||``.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (true) {
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

**Waarom onder?** Eerst trek je, en **daarna** kijk je of je gewonnen hebt.

## Is het touw bij A?

Sleep ``||logic:0 = 0||`` op het woord **waar**. Sleep ``||variables:touw||`` op de **eerste 0**.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

**Wat staat er nu?** _Als touw 0 is..._ Dan is de knoop helemaal bij speler A.

## Pijl naar A

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:toon pijl||`` in het **als**-blok. Kies **West** (naar links).

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
        basic.showArrow(ArrowNames.West)
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

## Feestmuziek

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` onder de pijl. Kies de melodie **opstarten** en **op de achtergrond**.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
        basic.showArrow(ArrowNames.West)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Ook voor B

Klik met de **rechtermuisknop** op het **als**-blok in knop A en kies **Dupliceren**. Sleep de kopie in het knop-B-blok, onder ``||variables:verander touw met 1||``.

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
        basic.showArrow(ArrowNames.West)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
    if (touw == 0) {
        basic.showArrow(ArrowNames.West)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

## B wint bij 24

Verander in het knop-B-blok de **0** in **24**, en kies bij de pijl **Oost** (naar rechts).

```blocks
let touw = 12
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
        basic.showArrow(ArrowNames.West)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
    if (touw == 24) {
        basic.showArrow(ArrowNames.East)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

## Probeer het

Klik heel vaak op **A**: 12 keer. Hoor je de feestmuziek? Zie je de pijl?

Hmm, de pijl is meteen weer weg! Dat komt door ``||basic:de hele tijd||``: die tekent de knoop er steeds opnieuw overheen. Dat los je nu op. 🔧

## 💡 Een vlag @showdialog

Bij een race gaat er een **vlag** omhoog als de race bezig is. Is de race voorbij? Dan gaat de vlag omlaag. 🏁

Zo'n vlag maak je met een variabele die **waar** of **onwaar** is. Onze vlag heet **bezig**.

- **bezig = waar**: er wordt getrokken. Teken de knoop.
- **bezig = onwaar**: er is een winnaar. Stop met tekenen en laat de pijl staan.

**Wat:** Je maakt de vlag **bezig** en zet hem omlaag als iemand wint.

**Waarom:** Dan blijft de pijl staan en kan niemand na de finish nog trekken.

## Maak de vlag

Maak een nieuwe variabele en noem hem **bezig**. Sleep ``||variables:stel bezig in op 0||`` in ``||basic:bij opstarten||``. Sleep ``||logic:waar||`` op de **0**.

```blocks
let touw = 12
let bezig = true
```

## Vlag omlaag bij A

Sleep ``||variables:stel bezig in op 0||`` in het **als**-blok van knop A, boven de pijl. Sleep ``||logic:onwaar||`` op de **0**.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
        bezig = false
        basic.showArrow(ArrowNames.West)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
    if (touw == 24) {
        basic.showArrow(ArrowNames.East)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

## Vlag omlaag bij B

Klik met de **rechtermuisknop** op ``||variables:stel bezig in op onwaar||`` en kies **Dupliceren**. Sleep de kopie boven de pijl in knop B.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
        bezig = false
        basic.showArrow(ArrowNames.West)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
    if (touw == 24) {
        bezig = false
        basic.showArrow(ArrowNames.East)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(touw / 5, 2)
    led.plot(touw / 5, 1)
    led.plot(touw / 5, 3)
})
```

## Alleen tekenen als het bezig is

Sleep een ``||logic:als dan||`` in ``||basic:de hele tijd||``. Sleep ``||basic:Wis scherm||`` en de drie ``||led:teken||`` blokken erin. Sleep ``||variables:bezig||`` op **waar**.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    touw += -1
    if (touw == 0) {
        bezig = false
        basic.showArrow(ArrowNames.West)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
    if (touw == 24) {
        bezig = false
        basic.showArrow(ArrowNames.East)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
basic.forever(function () {
    if (bezig) {
        basic.clearScreen()
        led.plot(touw / 5, 2)
        led.plot(touw / 5, 1)
        led.plot(touw / 5, 3)
    }
})
```

**Tip:** als je het onderste blok van een stapel sleept, gaat alles **eronder** mee. Pak daarom ``||basic:Wis scherm||`` vast: dan komen de teken-blokken vanzelf mee.

## Alleen trekken als het bezig is

Sleep een ``||logic:als dan||`` bovenaan in het knop-A-blok. Sleep alles wat in knop A zat erin. Sleep ``||variables:bezig||`` op **waar**.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        touw += -1
        if (touw == 0) {
            bezig = false
            basic.showArrow(ArrowNames.West)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    touw += 1
    if (touw == 24) {
        bezig = false
        basic.showArrow(ArrowNames.East)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
basic.forever(function () {
    if (bezig) {
        basic.clearScreen()
        led.plot(touw / 5, 2)
        led.plot(touw / 5, 1)
        led.plot(touw / 5, 3)
    }
})
```

**Waarom?** Is het spel voorbij, dan doet knop A niets meer. Zo kan niemand de knoop nog terugtrekken na de finish.

## Ook voor knop B

Doe hetzelfde in het knop-B-blok: een ``||logic:als dan||`` met ``||variables:bezig||``, en alles erin.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        touw += -1
        if (touw == 0) {
            bezig = false
            basic.showArrow(ArrowNames.West)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    if (bezig) {
        touw += 1
        if (touw == 24) {
            bezig = false
            basic.showArrow(ArrowNames.East)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
basic.forever(function () {
    if (bezig) {
        basic.clearScreen()
        led.plot(touw / 5, 2)
        led.plot(touw / 5, 1)
        led.plot(touw / 5, 3)
    }
})
```

## Probeer het

Klik 12 keer op **B**. Blijft de pijl naar rechts nu staan? Klik daarna op **A**: gebeurt er niets? Goed zo, de vlag werkt! 🏁

## 🧩 Nu: Nieuw potje met schudden @showdialog

**Wat:** Schud je de micro:bit, dan gaat de knoop terug naar het midden en gaat de vlag weer omhoog.

**Waarom:** Dan kun je meteen nog een keer spelen. Wie wint er van de drie potjes?

## Bij schudden

Sleep ``||input:bij schudden||`` uit ``||input:Invoer||`` naar het werkveld.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        touw += -1
        if (touw == 0) {
            bezig = false
            basic.showArrow(ArrowNames.West)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    if (bezig) {
        touw += 1
        if (touw == 24) {
            bezig = false
            basic.showArrow(ArrowNames.East)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onGesture(Gesture.Shake, function () {
})
basic.forever(function () {
    if (bezig) {
        basic.clearScreen()
        led.plot(touw / 5, 2)
        led.plot(touw / 5, 1)
        led.plot(touw / 5, 3)
    }
})
```

## Knoop terug

Sleep ``||variables:stel touw in op 0||`` in ``||input:bij schudden||``. Typ **12**.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        touw += -1
        if (touw == 0) {
            bezig = false
            basic.showArrow(ArrowNames.West)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    if (bezig) {
        touw += 1
        if (touw == 24) {
            bezig = false
            basic.showArrow(ArrowNames.East)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onGesture(Gesture.Shake, function () {
    touw = 12
})
basic.forever(function () {
    if (bezig) {
        basic.clearScreen()
        led.plot(touw / 5, 2)
        led.plot(touw / 5, 1)
        led.plot(touw / 5, 3)
    }
})
```

## Vlag omhoog

Sleep ``||variables:stel bezig in op 0||`` eronder. Sleep ``||logic:waar||`` op de **0**.

```blocks
let touw = 12
let bezig = true
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        touw += -1
        if (touw == 0) {
            bezig = false
            basic.showArrow(ArrowNames.West)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    if (bezig) {
        touw += 1
        if (touw == 24) {
            bezig = false
            basic.showArrow(ArrowNames.East)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        }
    }
})
input.onGesture(Gesture.Shake, function () {
    touw = 12
    bezig = true
})
basic.forever(function () {
    if (bezig) {
        basic.clearScreen()
        led.plot(touw / 5, 2)
        led.plot(touw / 5, 1)
        led.plot(touw / 5, 3)
    }
})
```

## Probeer het

Laat A of B winnen. Klik dan op de knop **SHAKE** van de micro:bit op het scherm. Staat de knoop weer in het midden? 🔄

![De knop SHAKE op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## 🧩 Nu: Echt touwtrekken @showdialog

**Wat:** Je zet het spel op je micro:bit en speelt tegen iemand.

**Waarom:** Knoppen klikken met de muis is leuk, maar echt drukken is veel spannender!

**Nodig:** Het batterijpakje en een tegenspeler.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Klaar voor de start

Leg de micro:bit plat op tafel, tussen jullie in. Speler **A** zit links, speler **B** rechts. Elke speler legt één vinger bij zijn eigen knop.

**Spelregel:** je drukt alleen op **je eigen** knop. Niet duwen of de micro:bit pakken! 🤝

## Trekken!

Roep samen: **3, 2, 1, trek!** Druk dan zo snel als je kunt op je knop.

Wie hoort als eerste de feestmuziek? Schud de micro:bit voor een nieuw potje. Speel er **drie** en kijk wie de meeste wint! 🏆

**Tip:** de micro:bit voelt elke **klik**: indrukken én loslaten. Snel tikken werkt beter dan de knop ingedrukt houden.

## Klaar! @showdialog

Super! Je hebt een echt **twee-spelers-spel** gemaakt, met een variabele, een deelsom en een vlag. 💪

🔑 **Geheime code: SPIERBAL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij elke klik een kort **tikje** horen met ``||music:speel toon||``. Geef A een hoge en B een lage toon.
2. Maak het spel **langer**: begin bij **24**, laat B winnen bij **48** en deel door **10** in plaats van 5.
3. Lastig: maak een **handicap** voor een sterke speler. Laat A bij elke klik **2** plekjes trekken in plaats van 1. Is het spel dan eerlijker?
