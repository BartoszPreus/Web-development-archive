<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="cos.css">
    <title>Formularzyk</title>
</head>

<body>
    <script src="skryptasik.js"></script>
    <p>CUSTOMIZE NEW WORLD</p>
    <div class="formularz">
        <div class="demo-wrap">
            <form action="wynik.php" method="get">

                <img src="./tlo.jpg" alt="obrazek" class="demo-bg">
                <div class="demo-content">
                    <!-- <img src="./tlo.jpg" alt="obrazek" id="obrazek"> -->
                    <fieldset>
                        <label>Land Caption</label>
                        <input type="text" name="caption" id="caption"
                            pattern="[A-ZŻŹĆĄŚĘŁÓŃ][A-Za-zżźćńółęąśŻŹĆĄŚĘŁÓŃ]{1,}" required>
                        <br><br>
                        <input type="radio" id="mass" name="maska" value="small">
                        <label>small</label>
                        <input type="radio" id="mass" name="maska" value="moderate" checked>
                        <label>moderate</label>
                        <input type="radio" id="mass" name="maska" value="large">
                        <label>large</label>
                        <br><br>
                        <label>Land form</label>
                        <select id="select" name="wybor">
                            <option value="archipelago">archipelago</option>
                            <option value="normal" selected>normal</option>
                            <option value="continents">continents</option>
                        </select>
                        <br><br>
                        <span id="spanik">
                            <label>Number of islands</label>
                            <input type="number" min="15" max="25" value="19" id="islands" name="islands" required>
                        </span>
                        <br><br>
                        <label>Land surface</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="mountains"
                            checked><label>mountains</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="hills"
                            checked><label>hills</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="rivers"
                            checked><label>rivers</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="lakes"
                            checked><label>lakes</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="deserts"><label>deserts</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="steppes"><label>steppes</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="savannas"><label>savannas</label>
                        <br>
                        <input type="checkbox" name="checkbox[]" id="checkbox" value="swamps"><label>swamps</label>
                        <br>
                        <br>
                        <span id="pomocnik">
                            <textarea id="textarea" name="textarea"
                                onclick="kliknecie()">Descibe vegetation...</textarea>
                            <!-- tu bedzie trzeba w jsie to zrobic -->
                        </span>
                        <br><br>

                        <div id="color-picker">
                            <label for="color-input">Wybierz kolor:</label>
                            <input type="color" id="color-input" name="kolorki" value="#fce91d">
                            <div id="temperature-value">Temperature: warm</div>
                        </div>
                        <br>


                        <div id="climate-range">
                            <label for="climate-input">Climate:</label>
                            <input type="range" id="climate-input" id="ranger" min="0" max="2" value="1">
                            <span id="wyniczek">
                                <output id="climate-label" name="klimacik" value="normal">Climate: normal</output><input
                                    type="hidden" id="wyborek" name="wyborek" value="normal"></span>
                        </div>

                        <br>


                        <button id="podsumowaie" onsubmit="funkcja()">Zatwierdź</button>
                        <button id="losowanie">losuj wszystkie ustawienia</button>
                        <input type="reset" value="czyszczenie" onclick="powrtotPlaceholdera()">

                    </fieldset>
            </form>
        </div>
    </div>
    </div>

    <script>


        var climate = document.getElementById('climate'),
            textarea = document.getElementById('textarea')




        function kliknecie() {
            pomocnik.innerHTML = `<textarea id="textarea" name="textarea"></textarea>`
        }

        function powrtotPlaceholdera() {
            pomocnik.innerHTML = `<textarea id="textarea" onclick="kliknecie()">Describe vegetation...</textarea>`

        }

        const climateInput = document.getElementById('climate-input');
        const climateLabel = document.getElementById('climate-label');
        const wyniczek = document.getElementById('wyniczek');

        climateInput.addEventListener('input', function () {
            const value = parseInt(this.value);
            switch (value) {
                case 0:
                    wyniczek.innerHTML = `<output id="climate-label" name="klimacik" value="arid">Climate: arid</output><input type="hidden" id="wyborek" name="wyborek" value="arid">`
                    // climateLabel.innerText = 'Climate: arid';
                    break;
                case 1:
                    wyniczek.innerHTML = `<output id="climate-label" name="klimacik" value="normal">Climate: normal</output><input type="hidden" id="wyborek" name="wyborek" value="normal">`
                    // climateLabel.innerText = 'Climate: normal';
                    break;
                case 2:
                    wyniczek.innerHTML = `<output id="climate-label" name="klimacik" value="wet">Climate: wet</output><input type="hidden" id="wyborek" name="wyborek" value="wet">`
                    // climateLabel.innerText = 'Climate: wet';
                    break;
            }
        });

        spanik = document.getElementById('spanik')
        select = document.getElementById('select')

        select.addEventListener("change", () => {
            const wybranaOpcja = select.value;
            if (wybranaOpcja === "archipelago") {
                spanik.innerHTML = `<label>Number of islands</label>
                    <input type="number" min="20" max="40" value="25" id="islands" name="islands" required>`
            }
            else if (wybranaOpcja === "normal") {
                spanik.innerHTML = `<label>Number of islands</label>
                    <input type="number" min="15" max="25" value="19" id="islands" name="islands" required>`
            }
            else {
                spanik.innerHTML = `<label>Number of islands</label>
                    <input type="number" min="5" max="10" value="7" id="islands" name="islands" required>`
            }
        });


        const colorInput = document.getElementById('color-input');
        const temperatureValue = document.getElementById('temperature-value');

        colorInput.addEventListener('input', function () {
            const colorValue = this.value;
            const pomocnik = colorValue
            const r = parseInt(colorValue.slice(1, 3), 16);
            const g = parseInt(colorValue.slice(3, 5), 16);
            const b = parseInt(colorValue.slice(5, 7), 16);
            const sum = r + g + b;

            if (sum < 256) {
                temperatureValue.innerText = 'Temperature: cool';
            } else if (sum > 510) {
                temperatureValue.innerText = 'Temperature: warm';
            } else {
                temperatureValue.innerText = 'Temperature: temperate';
            }

            temperatureValue.style.color = pomocnik;
            // colorInput.fontcolor(colorValue)
            colorInput.style.color = sum > 382 ? '#fff' : '#000';
        });

    </script>

</body>

</html>