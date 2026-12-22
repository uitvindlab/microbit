# Les 32: Sneeuwbol

## Welkom! @showdialog

Ken je een **sneeuwbol**? Je schudt hem, en dan dwarrelt er sneeuw naar beneden. ❄️

Vandaag wordt je micro:bit een sneeuwbol! Schud hem, dan hoor je een winterliedje en vallen er **sneeuwvlokjes**. Onderin blijft een laagje **sneeuw** liggen.

Geluid hoor je op een micro:bit V2 (met luidsprekertje). De sneeuw werkt op elke micro:bit.

**Wat:** Eerst zorg je dat de micro:bit Jingle Bells speelt als je hem schudt.

**Waarom:** Een sneeuwbol schud je, en met een liedje erbij wordt het feest.

## Schudden

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
input.onGesture(Gesture.Shake, function () {
})
```

## Een winterliedje

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` in ``||input:bij schudden||``. Kies **op de achtergrond**.

```blocks
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("C D E F G A B C5 ", 120), music.PlaybackMode.InBackground)
})
```

**Waarom op de achtergrond?** Dan speelt het liedje, terwijl de sneeuw al begint te vallen.

## Jingle Bells

Klik op de **noten** in het blokje. Maak de melodie zoals in de hint: drie keer **E**, een lege plek, en weer drie keer **E**. 🎵

```blocks
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
})
```

**Tip:** een **lege** plek is een rustje. Klinkt het al als "Jingle bells, jingle bells"?

## 💡 Wat is een lus? @showdialog

Je wilt niet één sneeuwvlok, maar **tien**!

Daarvoor gebruik je een **lus**. Dat is net als "doe 10 push-ups": je doet hetzelfde steeds opnieuw. 🔁

![Blokken die rondgaan in een pijl](https://uitvindlab.nl/microbit/img/lus.png)

**Wat:** Je laat tien sneeuwvlokken vallen, elk op een eigen plek.

**Waarom:** Één vlokje is nog geen sneeuwbui.

## Tien vlokken

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` onder het muziekblok. Verander de **4** in **10**.

```blocks
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
    }
})
```

## 💡 Waar valt de vlok? @showdialog

Elke vlok valt op een andere plek: soms links, soms rechts. Dat kies je met ``||math:kies willekeurig||``, net als een **dobbelsteen**. 🎲

De plek bewaar je in een **variabele** met de naam **x**: een doosje met een getal erin. x is hoe ver naar rechts. De lampjes tellen van **0** (links) tot **4** (rechts).

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **x** en klik op **Ok**.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
    }
})
```

## Een plek kiezen

Sleep ``||variables:stel x in op 0||`` **in** de lus. Sleep ``||math:kies willekeurig 0 tot 10||`` op de **0** en maak er **0** tot **4** van.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
    }
})
```

## 💡 Tellen in een lus @showdialog

Een vlok valt van **boven** naar **beneden**: rij 0, rij 1, rij 2, rij 3.

De lus ``||loops:voor index van 0 tot 4||`` **telt** voor je. De eerste keer is het getal 0, dan 1, dan 2... Net als een **lift** die verdieping voor verdieping naar beneden gaat. 🛗

**Wat:** Je laat de micro:bit tellen van rij 0 tot rij 3.

**Waarom:** Zo weet de vlok op welke rij hij nu is.

## Naar beneden tellen

Sleep ``||loops:voor index van 0 tot 4||`` onder ``||variables:stel x in op||``. Verander de **4** in **3**.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let index2 = 0; index2 <= 3; index2++) {
        }
    }
})
```

**Waarom 3?** De onderste rij (4) is voor het laagje sneeuw. Daar komt de vlok straks te liggen.

## Noem hem y

Klik in het voor-blok op **index**. Kies **Nieuwe variabele...** en noem hem **y**.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
        }
    }
})
```

**Waarom y?** y is hoe ver naar **beneden**. Zo heb je samen x en y: een plek op het scherm.

## 🧩 Nu: Een vlokje laten vallen @showdialog

**Wat:** Je zet een lampje aan, wacht even en zet het weer uit. Elke keer een rij lager.

**Waarom:** Zo lijkt het of de vlok echt naar beneden valt.

## Een vlokje

Klik op ``||led:Led||`` en sleep ``||led:wissel x 0 y 0||`` in de voor-lus.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
            led.toggle(0, 0)
        }
    }
})
```

**Wat doet dit blokje?** **wissel** zet een lampje **aan** als het uit is, en **uit** als het aan is.

## Op plek x

Sleep het ronde blokje ``||variables:x||`` op de **x**-plek. Sleep ``||variables:y||`` op de **y**-plek.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
            led.toggle(x, y)
        }
    }
})
```

## Even wachten

Sleep ``||basic:pauzeer (ms)||`` onder ``||led:wissel||``. Zet het op **150**.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
            led.toggle(x, y)
            basic.pause(150)
        }
    }
})
```

## Vlokje weer uit

Klik met de **rechtermuisknop** op ``||led:wissel x y||`` en kies **Dupliceren**. Zet de kopie onder ``||basic:pauzeer (ms)||``.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
            led.toggle(x, y)
            basic.pause(150)
            led.toggle(x, y)
        }
    }
})
```

**Wat doet dit?** Het lampje gaat aan, je wacht even, en het gaat weer uit. Een rij lager gebeurt hetzelfde. Zo lijkt het of de vlok **valt**!

## Probeer het

Klik op de knop **SHAKE** onder de micro:bit op het scherm. Dwarrelen de vlokjes naar beneden? ❄️

![De knop SHAKE onder de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## 🧩 Nu: Een laagje sneeuw @showdialog

**Wat:** Elke vlok blijft onderaan liggen.

**Waarom:** Zo groeit er een laagje sneeuw, net als in een echte sneeuwbol.

## Blijven liggen

Sleep ``||led:teken x y||`` **onder** de voor-lus, maar nog **in** de herhaal-lus. Zet **y** op **4**.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
            led.toggle(x, y)
            basic.pause(150)
            led.toggle(x, y)
        }
        led.plot(0, 4)
    }
})
```

## Op de goede plek

Sleep het ronde blokje ``||variables:x||`` op de **x**-plek van ``||led:teken x y||``.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
            led.toggle(x, y)
            basic.pause(150)
            led.toggle(x, y)
        }
        led.plot(x, 4)
    }
})
```

**Wat doet dit?** Als de vlok onderaan is, blijft hij liggen. **teken** zet het lampje aan en laat het aan. Zo groeit er een laagje sneeuw.

## Opnieuw schudden

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:Wis scherm||`` **helemaal bovenaan** in ``||input:bij schudden||``.

```blocks
let x = 0
input.onGesture(Gesture.Shake, function () {
    basic.clearScreen()
    music.play(music.stringPlayable("E E E - E E E - ", 120), music.PlaybackMode.InBackground)
    for (let index = 0; index < 10; index++) {
        x = randint(0, 4)
        for (let y = 0; y <= 3; y++) {
            led.toggle(x, y)
            basic.pause(150)
            led.toggle(x, y)
        }
        led.plot(x, 4)
    }
})
```

**Waarom?** Bij een echte sneeuwbol vliegt alle sneeuw weer op als je schudt. Nu begint je sneeuwbol ook steeds opnieuw.

## Probeer het

Klik op **SHAKE**. Vallen de vlokken en komt er onderin een laagje sneeuw? Klik nog een keer: begint het opnieuw? ⛄

## 🧩 Nu: Naar je echte micro:bit @showdialog

**Wat:** Je zet de sneeuwbol op je echte micro:bit.

**Waarom:** Dan kun je hem echt schudden.

**Nodig:** De **USB-kabel** en het **batterijpakje**.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Schud je sneeuwbol

Doe het **batterijpakje** aan je micro:bit en **schud** hem. Kijk hoe de sneeuw valt! ❄️

**Tip:** in een donkere kamer lijkt het nog meer op een echte sneeuwbol.

## Klaar! @showdialog

Prachtig! Je hebt je eigen **sneeuwbol** gemaakt. Een leuk cadeautje voor de winter. 🎄

🔑 **Geheime code: SNEEUWVLOK**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak van de **150** een **300**. Valt de sneeuw nu langzamer, net als echte sneeuw?
2. Laat het harder sneeuwen: verander **10** in **25** vlokken.
3. Lastig: speel het tweede stukje van Jingle Bells (**E G C D E**) als de sneeuw ligt. Zet een ``||music:speel melodie||`` **onder** de herhaal-lus.
