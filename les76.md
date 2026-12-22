# Les 76: Gedichtenmaker

## Welkom! @showdialog

**De hond danst op het dak.** **Een draak niest in de soep.** Wat een rare zinnen! 😄

Jouw micro:bit wordt een **gedichtenmaker**. Druk op **A** en hij verzint een nieuwe, gekke zin. **Schud** hem, en de zin schuift over het scherm.

Je leert hoe je een **lijst** met woorden maakt, en hoe je woorden aan elkaar plakt tot een zin.

**Wat heb je nodig?** Alleen je micro:bit en de USB-kabel. En iemand om je gedichten aan voor te lezen!

## 💡 Wat is een lijst? @showdialog

Een gewone variabele is een **doosje** met **één** ding erin. Een **lijst** is een doosje met **vakjes**: er passen **veel** dingen in, op een rijtje.

Net als een **boodschappenlijstje**: melk, brood, kaas, appels. 📝

Jouw gedichtenmaker krijgt drie lijsten:

- **wie**: de hond, een draak, de juf, een robot
- **doet wat**: danst, zingt, slaapt, niest
- **waar**: op het dak, in de soep, onder het bed, op de maan

In MakeCode vind je lijsten bij ``||arrays:Matrices||``.

**Wat:** Je maakt de eerste lijst: **onderwerpen**.

## Een lijst met tekst

Klik op **Geavanceerd** en dan op ``||arrays:Matrices||``. Sleep ``||arrays:stel tekstlijst in op lijst van||`` in ``||basic:bij opstarten||``.

```blocks
let tekstlijst = ["a", "b", "c"]
```

**Wat doet dit blokje?** Het maakt een lijst met drie vakjes: **a**, **b** en **c**.

## Geef hem een naam

Klik op het pijltje bij **tekstlijst** en kies **Naam van variabele wijzigen...** Typ **onderwerpen** en klik op **Ok**.

```blocks
let onderwerpen = ["a", "b", "c"]
```

## Wie?

Klik op **a** en typ **De hond**. Typ in het tweede vakje **Een draak** en in het derde **De juf**.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf"]
```

**Let op:** Begin met een **hoofdletter**. Deze woorden staan straks vooraan in de zin.

## Nog een vakje

Klik op het **plusje** van de lijst. Typ in het nieuwe vakje **Een robot**.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
```

**Wat doet het plusje?** Er komt een vakje **bij**. Zo kan je lijst zo lang worden als je wilt.

## 🧩 Nu: Een woord kiezen @showdialog

**Wat:** Druk je op **A**, dan kiest de micro:bit **zomaar** een woord uit de lijst en laat het zien.

**Waarom:** Zo is elk gedicht een **verrassing**, ook voor jou!

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
input.onButtonPressed(Button.A, function () {
})
```

## Tekens tonen

Sleep ``||basic:toon tekens||`` in ``||input:wanneer knop A wordt ingedrukt||``.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
input.onButtonPressed(Button.A, function () {
    basic.showString("Hello!")
})
```

## 💡 Willekeurig uit een lijst @showdialog

Stel je voor: je schrijft alle woorden op briefjes en doet ze in een **hoed**. Je trekt er met je ogen dicht **één** uit. 🎩

Dat doet het blok ``||arrays:willekeurige waarde ophalen uit||``. Elke keer trekt de micro:bit een ander briefje uit de lijst. Soms ook twee keer hetzelfde, net als bij een echte hoed!

## Trek een woord

Sleep uit ``||arrays:Matrices||`` het blok ``||arrays:willekeurige waarde ophalen uit||`` op het woordje in ``||basic:toon tekens||``. Kies **onderwerpen**.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
input.onButtonPressed(Button.A, function () {
    basic.showString(onderwerpen._pickRandom())
})
```

## Probeer het

Klik op het scherm een paar keer op knop **A**. Komt er steeds een ander woord voorbij? 🐶🐉🤖

## 🧩 Nu: Nog twee lijsten @showdialog

**Wat:** Je maakt de lijsten **werkwoorden** (wat doet hij?) en **plekken** (waar?).

**Waarom:** Met drie lijsten maak je een hele **zin**.

## Nog een lijst

Sleep nog een ``||arrays:stel tekstlijst in op lijst van||`` in ``||basic:bij opstarten||``, onder de eerste.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let tekstlijst = ["a", "b", "c"]
input.onButtonPressed(Button.A, function () {
    basic.showString(onderwerpen._pickRandom())
})
```

## Werkwoorden

Geef **tekstlijst** de naam **werkwoorden**, net als bij de eerste lijst: pijltje, **Naam van variabele wijzigen...**

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["a", "b", "c"]
input.onButtonPressed(Button.A, function () {
    basic.showString(onderwerpen._pickRandom())
})
```

## Wat doet hij?

Klik op het **plusje** voor een vierde vakje. Typ in de vakjes: **danst**, **zingt**, **slaapt** en **niest**.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
input.onButtonPressed(Button.A, function () {
    basic.showString(onderwerpen._pickRandom())
})
```

**Werkwoorden** zijn woorden die zeggen wat iemand **doet**.

## Plekken

Maak op dezelfde manier een derde lijst: **plekken**. Typ erin: **op het dak**, **in de soep**, **onder het bed** en **op de maan**.

```blocks
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    basic.showString(onderwerpen._pickRandom())
})
```

## 💡 Tekst aan elkaar plakken @showdialog

Je hebt nu drie woorden. Die moeten **achter elkaar** komen, als één zin.

Daarvoor is het blok ``||text:voeg samen||``. Het plakt stukjes tekst aan elkaar, net als treinwagons achter een locomotief. 🚂

Maar pas op: een computer zet **zelf geen spaties**. Plak je _De hond_ en _danst_ aan elkaar, dan krijg je **De honddanst**. Daarom zet je er zelf een **spatie** tussen.

**Wat:** Je plakt een onderwerp, een spatie, een werkwoord, een spatie en een plek aan elkaar.

## Een zin

Klik op ``||variables:Variabelen||`` en maak een variabele **zin**. Sleep ``||variables:stel zin in op 0||`` in ``||input:wanneer knop A wordt ingedrukt||``, **boven** ``||basic:toon tekens||``.

```blocks
let zin = 0
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = 0
    basic.showString(onderwerpen._pickRandom())
})
```

## Voeg samen

Klik op ``||text:Tekst||`` (onder **Geavanceerd**) en sleep ``||text:voeg samen||`` op de **0**.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "Hello" + "World"
    basic.showString(onderwerpen._pickRandom())
})
```

## Vijf wagons

Klik **drie keer** op het **plusje** van ``||text:voeg samen||``. Nu heeft hij **vijf** vakjes.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "Hello" + "World" + "" + "" + ""
    basic.showString(onderwerpen._pickRandom())
})
```

## Wagon 1: wie?

Sleep ``||arrays:willekeurige waarde ophalen uit onderwerpen||`` uit ``||basic:toon tekens||`` naar het **eerste** vakje van ``||text:voeg samen||``.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + "World" + "" + "" + ""
    basic.showString("")
})
```

## Wagon 2: een spatie

Klik in het **tweede** vakje. Haal de tekst weg en typ **één spatie**.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + "" + "" + ""
    basic.showString("")
})
```

**Zie je de spatie niet?** Dat klopt, een spatie is onzichtbaar. Het vakje wordt alleen een **heel klein beetje** breder.

## Wagon 3: wat doet hij?

Klik met de **rechtermuisknop** op ``||arrays:willekeurige waarde ophalen uit onderwerpen||`` en kies **Dupliceren**. Zet de kopie in het **derde** vakje en kies **werkwoorden**.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + werkwoorden._pickRandom() + "" + ""
    basic.showString("")
})
```

## Wagon 4: weer een spatie

Typ in het **vierde** vakje weer **één spatie**.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + werkwoorden._pickRandom() + " " + ""
    basic.showString("")
})
```

## Wagon 5: waar?

Dupliceer nog een keer ``||arrays:willekeurige waarde ophalen uit||``. Zet hem in het **laatste** vakje en kies **plekken**.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + werkwoorden._pickRandom() + " " + plekken._pickRandom()
    basic.showString("")
})
```

## Laat de zin zien

Sleep ``||variables:zin||`` in het lege vakje van ``||basic:toon tekens||``.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + werkwoorden._pickRandom() + " " + plekken._pickRandom()
    basic.showString(zin)
})
```

## Probeer het

Klik op het scherm op knop **A**. Schuift er een hele zin voorbij, met spaties ertussen? Wat een gekke zin! 😂

Klik nog een paar keer. Hoeveel verschillende zinnen kun je maken?

## 💡 Hoeveel gedichten? @showdialog

Je hebt **4** onderwerpen, **4** werkwoorden en **4** plekken.

Bij elk onderwerp passen 4 werkwoorden: dat zijn 4 × 4 = **16** begin-stukjes. En bij elk stukje passen 4 plekken: 16 × 4 = **64** zinnen!

Zet je in elke lijst **één** woord extra? Dan worden het er 5 × 5 × 5 = **125**. Elk woord erbij maakt heel veel nieuwe zinnen. 🤯

**Wat:** Knop A verzint stiekem een zin. Pas als je **schudt**, zie je hem.

**Waarom:** Zo wordt het spannend: wat heeft de gedichtenmaker nu weer bedacht?

## Bij schudden

Sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + werkwoorden._pickRandom() + " " + plekken._pickRandom()
    basic.showString(zin)
})
input.onGesture(Gesture.Shake, function () {
})
```

## Verhuizen

Sleep ``||basic:toon tekens zin||`` uit knop **A** naar ``||input:bij schudden||``.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + werkwoorden._pickRandom() + " " + plekken._pickRandom()
})
input.onGesture(Gesture.Shake, function () {
    basic.showString(zin)
})
```

## Klaar om te lezen

Sleep ``||basic:toon pictogram||`` in knop **A**, onder ``||variables:stel zin in op||``. Kies het **vinkje**.

```blocks
let zin = ""
let onderwerpen = ["De hond", "Een draak", "De juf", "Een robot"]
let werkwoorden = ["danst", "zingt", "slaapt", "niest"]
let plekken = ["op het dak", "in de soep", "onder het bed", "op de maan"]
input.onButtonPressed(Button.A, function () {
    zin = "" + onderwerpen._pickRandom() + " " + werkwoorden._pickRandom() + " " + plekken._pickRandom()
    basic.showIcon(IconNames.Yes)
})
input.onGesture(Gesture.Shake, function () {
    basic.showString(zin)
})
```

**Waarom?** Het vinkje zegt: _er staat een nieuw gedicht klaar!_ Maar wat erin staat, blijft nog geheim.

## Probeer het

Klik op knop **A**: zie je het vinkje? Klik dan op de knop **SHAKE** van de micro:bit op het scherm. Komt je gedicht voorbij? 🎉

![De knop SHAKE op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Een voorleesshow

Druk op **A** en geef de micro:bit aan iemand anders. Laat diegene **schudden** en het gedicht hardop **voorlezen**.

Wie krijgt de **gekste** zin? Schrijf de mooiste op. 📜

## Klaar! @showdialog

Bravo, dichter! Je hebt een **gedichtenmaker** gebouwd. Je weet nu hoe je **lijsten** maakt en hoe je tekst aan elkaar plakt. 🌟

🔑 **Geheime code: RIJMELAAR**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat een vriend of vriendin in elke lijst een **eigen woord** toevoegen met het plusje. Wie verzint het gekste woord?
2. Maak een **rijmpje**. Laat alle plekken eindigen op **-aan**: op de maan, naast de kraan, bij een zwaan. Maak een vierde lijst met **en at een banaan**, **en bleef stil staan** en **en wou naar huis gaan**. Plak er een achter de zin, met een spatie ertussen.
3. Lastig: maak een lijst **hoe**, met **gekke**, **kleine** en **natte**. Zet zo'n woord **voor** het dier: _De gekke hond_. Tip: haal **De** en **Een** uit de lijst **onderwerpen** en typ **De** in een eigen vakje van ``||text:voeg samen||``.
