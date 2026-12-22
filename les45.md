# Les 45: Waakhond

## Welkom! @showdialog

Je bouwt een **waakhond** die je kamer bewaakt! 🐕

Hoort hij een **hard geluid**? Dan draait hij zijn **kop** heen en weer en blaft hij: **woef woef**! Hij blaft ook als je op knop A drukt, of als iemand hem oppakt.

**Wat heb je nodig?** Een **micro:bit V2** (met microfoon en luidsprekertje) met de **servo**, aangesloten zoals in les 41. Een stukje **karton**, een stift en plakband.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

## 💡 Wat is een functie? @showdialog

Je hond blaft straks op **drie** momenten. Moet je dan drie keer dezelfde blokjes bouwen? Nee! 🙌

Je maakt een **eigen blok**: een **functie**. Het is net een **recept**. Het recept voor pannenkoeken schrijf je **één** keer op. Daarna zeg je alleen: "maak pannenkoeken!" 🥞

Jouw functie heet **blaf**. Daarin staan alle blokjes van het blaffen. Wil je dat de hond blaft? Dan zeg je: **aanroep blaf**.

**Wat:** Eerst schrijf je het recept: de functie **blaf**.

## Maak een functie

Klik op **Geavanceerd** en dan op ``||functions:Functies||``. Klik op **Maak een functie...**, klik op **doeIets** en typ **blaf**. Klik op **Klaar**.

```blocks
function blaf () {
}
```

**Wat doet dit blok?** Het blok ``||functions:functie blaf||`` is je **recept**. Alles wat je erin zet, hoort bij het blaffen.

## Kop opzij

Klik op ``||pins:Pinnen||`` en sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in ``||functions:functie blaf||``. Typ **45**.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
}
```

**Wat doet dit blokje?** De kop van de hond draait een stuk naar de **ene** kant.

## Woef!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder het servo-blokje. Kies een **lage** toets en **1/4 beat**.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
}
```

**Waarom laag?** Een grote hond blaft **laag**. Een kort toontje klinkt als een blaf. Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Kop naar de andere kant

Sleep nog een ``||pins:schrijf servo op pin P0 naar waarde||`` onder de toon. Typ **135**.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
}
```

## Nog een woef

Klik met de **rechtermuisknop** op het toon-blokje en kies **Dupliceren**. Sleep de kopie onder het tweede servo-blokje.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
}
```

## Kop weer recht

Sleep nog een ``||pins:schrijf servo op pin P0 naar waarde||`` helemaal onderin de functie. Typ **90**.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
}
```

**Wat staat er nu?** Kop opzij, woef, kop naar de andere kant, woef, kop weer **recht** vooruit. Het recept is klaar!

## Probeer het

Druk op de micro:bit op het scherm op **A** en **B**. Gebeurt er iets? Nee!

Dat klopt: een recept doet niets tot iemand zegt "maak het!" 📜

## 🧩 Nu: De functie gebruiken @showdialog

**Wat:** Je laat de hond blaffen als je op knop **A** drukt.

**Waarom:** Zo test je makkelijk of je recept goed is.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
})
```

## Aanroepen

Klik op ``||functions:Functies||`` en sleep ``||functions:aanroep blaf||`` in het knop-A-blok.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
```

**Wat doet dit blokje?** **Aanroepen** betekent: "doe nu alles wat in het recept **blaf** staat!"

## Probeer het

Druk op de micro:bit op het scherm op **A**.

Draait de arm van de servo heen en weer, en hoor je **woef woef**? 🐕

## 🧩 Nu: Luisteren @showdialog

**Wat:** Je hond blaft ook als hij een **hard geluid** hoort.

**Waarom:** Een echte waakhond let op, ook als niemand op een knop drukt! 👂

## Bij een hard geluid

Sleep ``||input:bij luid geluid||`` uit ``||input:Invoer||`` naar het werkveld.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
input.onSound(DetectedSound.Loud, function () {
})
```

**Wat doet dit blok?** Alles wat erin zit, gebeurt zodra de **microfoon** een hard geluid hoort.

## Blaf bij geluid

Sleep nog een ``||functions:aanroep blaf||`` in ``||input:bij luid geluid||``.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
input.onSound(DetectedSound.Loud, function () {
    blaf()
})
```

**Zie je het?** Eén klein blokje, en de hond doet alles van het recept. Je hoeft niets opnieuw te bouwen!

## Probeer het

Naast de micro:bit op het scherm staat nu een **microfoon** met een schuif. Schuif hem helemaal **omhoog**.

Blaft je hond? 🔊

## Bij schudden

Sleep ``||input:bij schudden||`` uit ``||input:Invoer||`` naar het werkveld. Sleep er nog een ``||functions:aanroep blaf||`` in.

```blocks
function blaf () {
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
input.onSound(DetectedSound.Loud, function () {
    blaf()
})
input.onGesture(Gesture.Shake, function () {
    blaf()
})
```

**Waarom?** Pakt een dief je waakhond op? Dan blaft hij ook! Nu roep je de functie op **drie** plekken aan.

## 💡 Eén keer veranderen @showdialog

Stel: je wilt dat de hond ook **boos kijkt** als hij blaft. Zonder functie moet je dat op **drie** plekken veranderen. 😩

Met een functie verander je alleen het **recept**. Alle drie de plekken doen dan meteen het nieuwe! 🎉

Dat is het grote voordeel van een functie: **één keer** bouwen, **vaak** gebruiken, **één keer** veranderen.

**Wat:** Je zet een boos gezicht in de functie blaf.

## Boos kijken

Klik op ``||basic:Basis||`` en sleep ``||basic:toon pictogram||`` **bovenaan** in ``||functions:functie blaf||``. Kies het **boze** gezicht.

```blocks
function blaf () {
    basic.showIcon(IconNames.Angry)
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
input.onSound(DetectedSound.Loud, function () {
    blaf()
})
input.onGesture(Gesture.Shake, function () {
    blaf()
})
```

## Weer rustig

Sleep ``||basic:Wis scherm||`` **onderaan** in ``||functions:functie blaf||``. Je vindt het bij ``||basic:Basis||`` onder **...meer**.

```blocks
function blaf () {
    basic.showIcon(IconNames.Angry)
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.clearScreen()
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
input.onSound(DetectedSound.Loud, function () {
    blaf()
})
input.onGesture(Gesture.Shake, function () {
    blaf()
})
```

**Wat doet dit blokje?** Na het blaffen is het scherm weer **leeg**. De hond is weer rustig.

## Probeer het

Druk op **A**, klik op **SHAKE** en schuif de microfoon omhoog. Kijkt de hond **alle drie** de keren boos?

Je hebt maar **één** plek veranderd! 😠

![De knop SHAKE op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## 🧩 Nu: De echte waakhond @showdialog

**Wat:** Je maakt de micro:bit klaar voor de echte servo en bouwt een kop van karton.

**Waarom:** Een echte hond hoort zijn eigen blaf. Dat mag je hond niet in de war brengen!

**Nodig:** karton, een stift en plakband.

## Geluid niet via pin 0

Klik op ``||pins:Pinnen||`` en sleep ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||``. Kies **onwaar**.

```blocks
function blaf () {
    basic.showIcon(IconNames.Angry)
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.clearScreen()
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
input.onSound(DetectedSound.Loud, function () {
    blaf()
})
input.onGesture(Gesture.Shake, function () {
    blaf()
})
pins.setAudioPinEnabled(false)
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar daar zit je servo! Met dit blokje gaat het geluid alleen naar het luidsprekertje.

## Niet schrikken van jezelf

Klik op ``||input:Invoer||`` en sleep ``||input:drempelwaarde van geluid luid instellen op||`` ook in ``||basic:bij opstarten||``. Typ **200**.

```blocks
function blaf () {
    basic.showIcon(IconNames.Angry)
    pins.servoWritePin(AnalogPin.P0, 45)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 135)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.clearScreen()
}
input.onButtonPressed(Button.A, function () {
    blaf()
})
input.onSound(DetectedSound.Loud, function () {
    blaf()
})
input.onGesture(Gesture.Shake, function () {
    blaf()
})
pins.setAudioPinEnabled(false)
input.setSoundThreshold(SoundThreshold.Loud, 200)
```

**Waarom?** Nu moet een geluid **harder** zijn voordat de hond blaft. Zo blaft hij niet steeds opnieuw van zijn **eigen** woef.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: de kop

Teken een **hondenkop** op karton, zo groot als je hand, met oren, ogen en een neus. Knip hem uit. 🐶

## Bouwen: kop op de servo

Plak de kop met plakband op het witte armpje. Plak de servo op de rand van een doosje: dat is de **nek**.

**Let op:** maak de kop niet te zwaar. De servo is op 3 volt niet zo sterk.

## Wakker worden!

Klap hard in je handen bij je waakhond. Draait hij zijn kop en blaft hij? 👏

Blaft hij nooit? Typ dan een **lager** getal bij de drempel. Blaft hij steeds vanzelf? Typ een **hoger** getal.

## Klaar! @showdialog

Woef! Je hebt een echte **waakhond** gebouwd. En je hebt je eerste **functie** gemaakt: je eigen blok dat je steeds opnieuw kunt gebruiken. 🐕

🔑 **Geheime code: WOEFWOEF**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de hond **drie** keer blaffen in plaats van twee. Hoeveel plekken moet je veranderen?
2. Maak een tweede functie **kwispel**: de kop gaat snel een paar keer een klein stukje heen en weer, met een **blij** gezicht. Roep hem aan met knop **B**.
3. Lastig: laat de hond alleen blaffen als het **donker** is, net als een echte nachtwaker. Tip: zet een ``||logic:als dan||`` met ``||input:lichtniveau||`` om de aanroep in ``||input:bij luid geluid||``.
