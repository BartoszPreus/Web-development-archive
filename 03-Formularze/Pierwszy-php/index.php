<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <title>Zestawienie gotówki</title>
</head>
<body>
    <!-- <fieldset>Zestawienie Szczegółowe<fieldset> -->
        <label>Wybierz plik z kwotami do wpłaty<label>
            <form action="..." enctype="multipart/form-data" accept="lista typów">
            <input type="file" name="nazwa">
            <br>
            <input type="submit" id="zatwierdzanie" value="Generuj zestawienie ">
        </form>

        <table>
            <tr>
                <th>Month</th>
                <th>Savings</th>
            </tr>
            <tr>
                <td id="1">January</td>
                <td>$100</td>
            </tr>
            <tr>
                <td id="1">February</td>
                <td>$80</td>
            </tr>
        </table>
    
</body>
</html>