<!DOCTYPE html>
<html lang="pl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Warzywniak</title>
    <link rel="stylesheet" href="styl2.css">
</head>

<body>
    <div id="baner1">
        <h1>Internetowy sklep z eko-warzywami</h1>
    </div>
    <div id="baner2">
        <ol>
            <li>warzywa</li>
            <li>owoce</li>
            <li><a href="https://terapiasokami.pl/" target="_blank">soki</a></li>
        </ol>
    </div>
    <div id="glowny">
        <!-- skrypt  -->
        <?php
        $polaczeni = mysqli_connect('localhost', 'root', '', 'dane2');
        $zapytanie1 = "SELECT nazwa, ilosc, opis, cena, zdjecie FROM produkty WHERE Rodzaje_id IN (1,2);";
        $wyniczek2 = mysqli_query($polaczeni, $zapytanie1);
        while ($row = mysqli_fetch_assoc($wyniczek2)) {
            echo "<div id='produkt'><img src='{$row['zdjecie']}' alt='warzywniak'><h5>{$row['nazwa']}</h5><p>opis: {$row['opis']}</p><p>na stanie: {$row['ilosc']}</p><h2>{$row['cena']}zł</h2></div>";
        }

        ?>
    </div>
    <div id="stopka">
        <form action="sklep.php" method="post">
            <label for="nazwa">Nazwa: <input type="text" name="nazw" id="nazwa"></label>
            <label for="cena">Cena: <input type="text" name="cen" id="cena"></label>
            <input type="submit" name="submit" id="przycisk" value="Dodaj produkt">
        </form>
        <?php

        if (($_SERVER['REQUEST_METHOD'] == 'POST') && isset($_POST['submit'])) {
            $nazwa = $_POST['nazw'];
            $cena = $_POST['cen'];
            $zapytanie4 = "INSERT INTO produkty (id, Rodzaje_id, Producenci_id, nazwa, ilosc, opis, cena, zdjecie) VALUES ( NULL, (SELECT id FROM rodzaje WHERE nazwa='owoce'), (SELECT id FROM producenci WHERE nazwa='warzywa-rolnik'), '$nazwa', 10.0, NULL, $cena, 'owoce.jpg');";
            $wyslanie = mysqli_query($polaczeni, $zapytanie4);

        }
        mysqli_close($polaczeni)
            ?>
        Stronę wykonał: 059345034
    </div>
</body>

</html>