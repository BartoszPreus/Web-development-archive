<!DOCTYPE html>
<html lang="pl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hurtownia</title>
    <link rel="stylesheet" href="styl1.css">
</head>

<body>
    <div id="logo">
        <img src="./komputer.png" alt="hurtownia komputerowa">
    </div>
    <div id="lista">
        <ul>
            <li>Sprzęt</li>
            <ol>
                <li>Procesory</li>
                <li>Pamięci RAM</li>
                <li>Monitory</li>
                <li>Obudowy</li>
                <li>Karty graficzne</li>
                <li>Dyski twarde</li>
            </ol>
            <li>Oprogramowanie</li>

        </ul>
    </div>
    <div id="formularz">
        <h2>Hurtownia komputerowa</h2>
        <form action="sklep.php" method="post">
            <legend>Wybierz kategorię sprzętu
                <br><input type="number" name="numerek"><input type="submit" name="submit" value="SPRAWDŹ">
            </legend>
        </form>
    </div>
    <div id="glowny">
        <h1>Podzespoły we wskazanej kategorii</h1>
        <!-- SKRYPT -->
        <?php

        // $polaczeni = mysqli_connect("localhost", "root", "", "sklep");
        
        // if ($polaczeni->connect_error) {
        //     die("Błąd połączenia z bazą danych: " . $polaczeni->connect_error);
        // }
        // if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST["submit"])) {
        //     $numerek = $_POST['numerek'];
        //     echo "Wybierz poprwną kategorię sprzętu";
        //     $zapytanie1 = "SELECT nazwa, opis, cena FROM podzespoly WHERE typy_id = '$numerek';";
        //     $wynik = mysqli_query($polaczeni, $zapytanie1);
        //     if ($wynik->num_rows > 0) {
        //         while ($row = mysqli_fetch_assoc($wynik)) {
        //             echo "<p>{$row['nazwa']} {$row['opis']} {$row['cena']}</p>";
        //         }                
        //     }
        //     else {
        //         echo "BRAK WYNIKOW DLA WYBRANEGO PODZESPOLU."
        //     }
        

        // }
        // mysqli_close($polaczeni)
        
        // Połączenie z bazą danych
        $servername = "localhost";
        $username = "root";
        $password = "";
        $dbname = "sklep";

        $conn = new mysqli($servername, $username, $password, $dbname);

        // Sprawdzenie połączenia
        if ($conn->connect_error) {
            die("Błąd połączenia z bazą danych: " . $conn->connect_error);
        }

        // Sprawdzenie, czy formularz został zatwierdzony
// ...
        
        if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST["submit"])) {
            $wybrane_podzespol = $_POST["numerek"];

            if ($wybrane_podzespol >= 1 && $wybrane_podzespol <= 6) {
                $zapytanie1 = "SELECT nazwa, opis, cena FROM podzespoly WHERE typy_id = '$wybrane_podzespol'";
                $wynik = $conn->query($zapytanie1);

                if ($wynik) {
                    if ($wynik->num_rows > 0) {
                        while ($row = $wynik->fetch_assoc()) {
                            echo "<p>{$row['nazwa']} {$row['opis']} CENA: {$row['cena']}</p>";
                        }
                    } else {
                        echo "Brak wyników dla wybranego typu podzespołu.";
                    }
                } else {
                    echo "Błąd zapytania do bazy danych: " . $conn->error;
                }
            } else {
                echo "Wybierz poprawny typ podzespołu sprzętu.";
            }
        }




        // Zamknięcie połączenia z bazą danych
        $conn->close();



        ?>
    </div>
    <div id="stopka">
        <h3>Hurtownia działa od poniedziałku do soboty w godzinach 7<sup>00</sup>-16<sup>00</sup></h3>
        <a href="mailto:bok@hurtownia.pl">Napisz do nas</a>
        Partnerzy
        <a href="http://intel.pl" target="_blank">Intel</a><a href="http://amd.pl" target="_blank">AMD</a>
        <p>Stronę wykonał: 0459753704</p>
    </div>
</body>

</html>