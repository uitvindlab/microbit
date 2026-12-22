# Les 34: Geleidingstester

## Welkom! @showdialog

Welke dingen in huis laten **stroom** door? Een lepel? Een gum? Een appel? Je gaat het onderzoeken als een echte uitvinder! 🔬

Je maakt een **tester** met twee stroken folie. Leg er iets op, en de micro:bit laat een **vinkje** of een **kruisje** zien.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, keukenfolie, plakband, een stuk karton, papier en een potlood. En spullen om te testen: een lepel, een munt, een gum, een stukje fruit, een plastic beker en een glas water met zout.

![De micro:bit met een foliestrook van P0 en een van GND, de uiteinden raken een lepel](https://uitvindlab.nl/microbit/img/geleidingstester.png)

## 💡 Geleiders en isolatoren @showdialog

Stroom is een beetje zoals water in een glijbaan. Sommige dingen zijn een **open glijbaan**: de stroom kan er makkelijk door. Dat heet een **geleider**. Metaal is een goede geleider. ⚡

Andere dingen zijn een **dichte deur**: de stroom komt er niet door. Dat heet een **isolator**. Plastic, rubber en glas zijn isolatoren.

Daarom zit er om elk snoer in huis een laagje **plastic**. Binnenin zit **metaal** voor de stroom.

## 💡 Hoe meet de micro:bit stroom? @showdialog

Eén strook folie zit aan pin **P0**, de andere aan **GND**. De micro:bit geeft P0 een heel klein duwtje stroom.

Leg je er niets tussen? Dan blijft het duwtje in P0 hangen: een **hoog** getal. Leg je een **lepel** op beide stroken? Dan loopt de stroom door de lepel weg naar GND: een **laag** getal.

Het getal gaat van **0** tot **1023**. Dus: **hoe lager het getal, hoe beter het geleidt**. Dit is heel veilig: de micro:bit gebruikt maar een piepklein beetje stroom.

**Wat:** Je laat de micro:bit het getal van pin **P0** op het scherm zien.

**Waarom:** Zo kun je straks zien of iets stroom doorlaat.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

**Waarom?** Eerst ga je meten welke getallen de micro:bit geeft. Dan weet je straks wat **geleiden** is.

## Meet pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:lees analoog pin P0||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
```

**Wat doet dit blokje?** Het meet hoeveel stroom er bij pin **0** is, en de micro:bit laat dat getal zien.

## Probeer het

Klik op de micro:bit op het scherm op pin **P0** en sleep met de muis omhoog of omlaag. Er staat nu een getal bij de pin.

Laat de micro:bit hetzelfde getal zien? 🔢

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: De tester bouwen @showdialog

**Wat:** Je maakt twee foliedraadjes en een testplek op karton.

**Waarom:** Op die testplek leg je straks de spullen die je wilt testen.

**Nodig:** Keukenfolie, plakband en een stuk karton.

## Bouwen: draadje aan P0

Maak een **foliedraadje**: een lange strook folie, in de lengte heel smal gevouwen. Steek het eind door het grote gat van **P0**, knijp het vast en zet er plakband over.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

**Let op:** de folie mag alleen het grote gat raken, niet de andere pinnen. Heb je krokodillenklemmen? Die mogen ook.

## Bouwen: draadje aan GND

Maak nog een foliedraadje en zet het vast in het grote gat van **GND**, helemaal rechts.

De twee draadjes mogen elkaar **nergens** raken.

## Bouwen: de testplek

Plak de andere uiteinden van de twee draadjes op het stuk karton, **2 vingers** uit elkaar. Laat het puntje van de folie bloot, zodat je er iets op kunt leggen.

![De micro:bit met een foliestrook van P0 en een van GND, de uiteinden raken een lepel](https://uitvindlab.nl/microbit/img/geleidingstester.png)

## 🧩 Nu: Meten met je tester @showdialog

**Wat:** Je meet met niets op de testplek, en daarna met een lepel.

**Waarom:** Met die twee getallen kies je straks je drempel.

**Nodig:** Een metalen **lepel**.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: niets

Leg **niets** op de testplek en raak de folie niet aan. Welk getal zie je? Schrijf het op.

Dit is je **niets-getal**. Het kan een beetje heen en weer springen: schrijf het **laagste** getal op dat je ziet.

## Meet: een lepel

Leg een **metalen lepel** op de testplek, zodat hij **beide** stroken raakt.

Wordt het getal heel laag, bijna **0**? Dan werkt je tester! 🥄

## 💡 Een drempel kiezen @showdialog

Stel: niets gaf **700** en de lepel gaf **0**. Kies een getal **ertussenin**, bijvoorbeeld **350**.

Lager dan 350? Dan geleidt het. Hoger? Dan niet. Zo'n grens heet een **drempel**.

Jouw getallen zijn vast anders. Elke micro:bit en elk stukje folie meet net iets anders. Daarom meet je eerst zelf!

**Wat:** Je laat de micro:bit het getal van P0 vergelijken met jouw drempel.

**Waarom:** Zo weet hij of iets geleidt of niet.

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

**Wat doet dit blokje?** **Als** het geleidt, **dan** iets doen. **Anders** iets anders. Net als: _als het regent, neem je een jas, anders niet_.

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (0 < 0) {
    } else {
    }
})
```

## Meet pin 0

Sleep ``||pins:lees analoog pin P0||`` op de **eerste 0**.

```blocks
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 0) {
    } else {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **350**.

```blocks
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
    } else {
    }
})
```

**Wat staat er nu?** _Als het getal kleiner is dan 350..._ Dus: als het geleidt.

## 🧩 Nu: Vinkje of kruisje @showdialog

**Wat:** Geleidt het, dan zie je een vinkje. Anders een kruisje.

**Waarom:** Zo zie je in één keer wat je test laat zien.

## Vinkje

Sleep ``||basic:toon pictogram||`` in het **dan**-gat. Kies het **vinkje**. ✔️

```blocks
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        basic.showIcon(IconNames.Yes)
    } else {
    }
})
```

## Kruisje

Sleep nog een ``||basic:toon pictogram||`` in het **anders**-gat. Kies het **kruisje**.

```blocks
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## Probeer het

Sleep op het scherm bij pin **P0** het getal **omlaag**, onder je drempel. Zie je het vinkje?

Sleep het weer **omhoog**. Komt het kruisje?

## 🧩 Nu: Een piepje @showdialog

**Wat:** Bij een vinkje hoor je ook een piepje.

**Waarom:** Dan hoef je niet steeds naar het scherm te kijken.

## Een piepje

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder het vinkje. Kies een **hoge** toets en **1/4 beat**.

```blocks
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        basic.showIcon(IconNames.Yes)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Geluid niet via pin 0

Sleep uit ``||pins:Pinnen||`` het blok ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        basic.showIcon(IconNames.Yes)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 meet nu jouw spullen! Met dit blokje stoort het geluid je meting niet.

## Test de lepel

Klik op ``|Downloaden|``. Leg de **lepel** weer op de testplek.

Zie je het vinkje en hoor je het piepje? Haal de lepel weg: komt het kruisje? 🎉

## 🧩 Nu: Onderzoeken wat geleidt @showdialog

**Wat:** Je raadt eerst, en dan test je allerlei spullen.

**Waarom:** Zo ontdek je welke dingen geleiders zijn en welke isolatoren.

**Nodig:** Een munt, een gum, een plastic beker, papier en een potlood, een stukje fruit en een glas water met zout.

## Eerst raden!

Pak een papiertje en maak een **tabel**: links de spullen, dan een rijtje **Ik denk** en een rijtje **Getest**.

Schrijf onder elkaar: munt, gum, potloodstreep, fruit, plastic beker, zout water. Raad bij elk: ✔️ of ❌? Zo doen echte onderzoekers het: **eerst raden, dan testen**.

## Test: munt, gum en beker

Leg ze één voor één op de testplek. Raak de folie zelf niet aan. Schrijf bij **Getest** wat je ziet.

Had je het goed geraden? 🤔

## Test: de potloodstreep

Teken op papier met een potlood een **dikke, donkere streep**, zo lang als je duim. Kras er een paar keer overheen. Leg het papier zo neer dat de twee foliepuntjes allebei op de streep liggen.

**Wist je dat?** In een potlood zit geen lood, maar **grafiet**. Dat is een soort koolstof, en dat geleidt! Hoe dikker de streep, hoe beter.

## Test: fruit

Leg een stukje **fruit** op de testplek, met het **natte** binnenkant op de folie. Een partje appel of sinaasappel werkt goed.

Fruit zit vol **sap**: water met een beetje zout en zuur. Dat geleidt een beetje. 🍊

## Test: zout water

Doe een flinke schep **zout** in een glas water en roer. Hang de twee foliepuntjes **aan twee kanten** in het glas. Plak ze vast aan de buitenkant van het glas.

Zet de micro:bit zelf **ver van het glas**, zodat hij droog blijft. Geleidt zout water? 🧂

## 💡 Een beetje of veel? @showdialog

Je tester zegt alleen **ja** of **nee**. Maar een lepel geleidt veel beter dan een potloodstreep!

Met een **staafje** van lampjes kun je zien **hoeveel** iets geleidt. Een vol staafje: heel goed. Een klein staafje: een beetje.

Het getal van P0 is juist **laag** als iets goed geleidt. Daarom draai je het om: **niets-getal min de meting**. Lepel: 700 - 0 = **700**, vol staafje. Niets: 700 - 700 = **0**, leeg.

**Wat:** Je maakt een staafje dat laat zien hoe goed iets geleidt.

**Waarom:** Zo zie je het verschil tussen een lepel en een potloodstreep.

## Het vinkje weg

Sleep ``||basic:toon pictogram||`` met het **vinkje** naar de prullenbak.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## Een staafdiagram

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` boven het piepje, in het **dan**-gat.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        led.plotBarGraph(0, 0)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## Min

Klik op ``||math:Rekenen||`` en sleep ``||math:0 - 0||`` op de **eerste 0** van het staafdiagram.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        led.plotBarGraph(0 - 0, 0)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## 🧩 Nu: Het staafje goed zetten @showdialog

**Wat:** Je rekent uit: jouw niets-getal min de meting.

**Waarom:** Dan wordt het staafje voller als iets beter geleidt.

## Jouw niets-getal

Typ in de **eerste 0** van ``||math:0 - 0||`` jouw **niets-getal**, bijvoorbeeld **700**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        led.plotBarGraph(700 - 0, 0)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## Min de meting

Klik met de **rechtermuisknop** op ``||pins:lees analoog pin P0||`` in je ``||logic:als||`` blok en kies **Dupliceren**. Sleep de kopie op de **0** achter het minteken.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        led.plotBarGraph(700 - pins.analogReadPin(AnalogPin.P0), 0)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## Hoe vol is vol?

Typ bij **tot en met** ook jouw **niets-getal**, bijvoorbeeld **700**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 350) {
        led.plotBarGraph(700 - pins.analogReadPin(AnalogPin.P0), 700)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

**Wat doet dit?** Zo is het staafje helemaal vol als iets **perfect** geleidt, zoals de lepel.

## Ook een beetje

Verander de drempel **350** in een getal **net onder je niets-getal**, bijvoorbeeld **600**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 600) {
        led.plotBarGraph(700 - pins.analogReadPin(AnalogPin.P0), 700)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

**Waarom?** Nu krijgen ook dingen die **een beetje** geleiden een staafje, in plaats van een kruisje.

## Probeer het

Sleep op het scherm bij pin **P0** het getal langzaam van **0** omhoog. Wordt het staafje kleiner? En boven je drempel: het kruisje? 📊

## Test opnieuw

Klik op ``|Downloaden|``. Test de lepel, de potloodstreep, het fruit en het zoute water nog een keer.

Welke geeft het **volste** staafje? Schrijf het erbij in je tabel. Komt het kruisje al als er niets ligt? Kies dan een lagere drempel.

## Klaar! @showdialog

Super! Je bent nu een echte **stroomonderzoeker**. Je weet welke dingen geleiders zijn en welke isolatoren. 🌟

🔑 **Geheime code: ELEKTRON**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Test nog meer spullen: een sleutel, een blaadje, een natte spons, je eigen vingers (houd van elke strook één puntje vast). Wat denk je eerst?
2. Laat bij het kruisje ook een **laag** toontje horen, zodat je de tester kunt gebruiken zonder te kijken.
3. Lastig: maak een **potlood-tekening** die stroom geleidt. Teken een dikke lijn van de ene strook naar de andere, met een bocht erin. Wordt het staafje kleiner als de lijn langer is?
