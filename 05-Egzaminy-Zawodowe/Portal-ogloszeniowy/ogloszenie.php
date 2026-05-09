<!DOCTYPE html>
<html lang="pl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portal ogłoszeniowy</title>
    <link rel="stylesheet" href="styll.css">
</head>

<body>
    <div id="baner">
        <h1>Portal Ogłoszeniowy</h1>
    </div>
    <div id="lewy">
        <h2>Kategorie ogłoszeń</h2>
        <ol>
            <li>Książki</li>
            <li>Muzyka</li>
            <li>Filmy</li>
        </ol>
        <img src="./ksiazki.jpg" alt="Kupię/spedam ksiązkę">
        <table>
            <tr>
                <td>Liczba ogłoszeń</td>
                <td>Cena ogłoszenia</td>
                <td>Bonus</td>
            </tr>
            <tr>
                <td>1-10</td>
                <td>1 PLN</td>
                <td rowspan="3">Subskrypcja newslettera to upust 0,20 PLN na ogłoszenie</td>
            </tr>
            <tr>
                <td>11-50</td>
                <td>0,80</td>
            </tr>
            <tr>
                <td>51 i więcej</td>
                <td>0,60 PLN</td>
            </tr>
        </table>
    </div>
    <div id="prawy">
        <h2>Ogłoszenia kategorii książki</h2>
        <!-- SKRYPT -->
        <?php
        $polaczeni = mysqli_connect("localhost", "root", "", "ogloszenia");
        $zapytanie1 = "SELECT id, tytul, tresc FROM ogloszenie WHERE kategoria = '1';";
        $zapytanie2 = "SELECT u.telefon AS 'telefon' FROM uzytkownik u JOIN ogloszenie o ON u.id = o.uzytkownik_id;";
        $wynik1 = mysqli_query($polaczeni, $zapytanie1);
        $wynik2 = mysqli_query($polaczeni, $zapytanie2);
        while (($row = mysqli_fetch_assoc($wynik1)) && ($row2 = mysqli_fetch_assoc($wynik2))) {
            echo "<h3>{$row['id']}{$row['tytul']}</h3>";
            echo "<p>{$row['tresc']}</p>";
            echo "<p>telefon kontaktowy: {$row2['telefon']}</p>";
        }
        // while ($row2 = mysqli_fetch_assoc($wynik2)) {
        //     echo "<p>telefon kontaktowy: {$row2['telefon']}</p>";
        // }
        
        mysqli_close($polaczeni);
        ?>
    </div>
    <div id="stopka">
        Portal ogłoszeniowy opracował: 34089573409
    </div>

</body>

</html>