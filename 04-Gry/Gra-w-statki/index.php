<!DOCTYPE html>
<html>
<head>
<title>Plansza do gry w statki</title>
<style type="text/css">
table {
border-collapse: collapse;
margin: 20px auto;
}
td {
border: 1px solid black;
width: 30px;
height: 30px;
padding: 0;
}
.empty {
background-color: white;
}
.ship {
background-color: gray;
}
.gap {
background-color: lightgray;
}
</style>
</head>
<body>
<?php
// Utwórz pustą planszę 10x10
$board = array_fill(0, 11, array_fill(0, 11, -1));
for ($i = 1; $i <= 10; $i++) {
for ($j = 1; $j <= 10; $j++) {
$board[$i][$j] = 0;
}
}
// Funkcja losująca pozycję i orientację statku
function generateShip($size) {
    global $board;
    do {
        $x = rand(1, 10);
        $y = rand(1, 10);
        $orientation = rand(0, 1);

        // Sprawdź, czy współrzędne x lub y kolejnej kratki są większe niż 10
        $invalidPosition = false;
        for ($i = 0; $i < $size; $i++) {
            $xx = $x + ($orientation == 0 ? $i : 0);
            $yy = $y + ($orientation == 1 ? $i : 0);
            if ($xx > 10 || $yy > 10) {
                $invalidPosition = true;
                break;
            }
        }
        if ($invalidPosition) {
            continue;
        }

    } while (!isPositionValid($x, $y, $orientation, $size));
$ship = array();
for ($i = 0; $i < $size; $i++) {
$ship[] = array(
'x' => $x + ($orientation == 0 ? $i : 0),
'y' => $y + ($orientation == 1 ? $i : 0)
);
$board[$y + ($orientation == 1 ? $i : 0)][$x + ($orientation == 0 ? $i : 0)] = $size;
}
return $ship;
}
// Funkcja sprawdzająca, czy pozycja i orientacja statku są poprawne
function isPositionValid($x, $y, $orientation, $size) {
global $board;
for ($i = -1; $i <= $size; $i++) {
for ($j = -1; $j <= 1; $j++) {
for ($k = -1; $k <= 1; $k++) {
$xx = $x + ($orientation == 0 ? $i : 0) + $j;
$yy = $y + ($orientation == 1 ? $i : 0) + $k;
if ($xx < 1 || $xx > 10 || $yy < 1 || $yy > 10) {
continue;
}
if ($board[$yy][$xx] != 0) {
return false;
}
}
}
}
// Sprawdź, czy współrzędne x i y są mniejsze lub równe 10
if ($x > 10 || $y > 10) {
return false;
}
return true;
}
// Wygeneruj statki
$ships = array();
$ships[] = generateShip(4);
for ($i = 0; $i < 2; $i++) {
$ships[] = generateShip(3);
}
for ($i = 0; $i < 3; $i++) {
$ships[] = generateShip(2);
}
for ($i = 0; $i < 4; $i++) {
$ships[] = generateShip(1);
}
// Wyświetl planszę
echo '<table>';
for ($i = 1; $i <= 10; $i++) {
echo '<tr>';
for ($j = 1; $j <= 10; $j++) {
$cellClass = 'empty';
if ($board[$i][$j] > 0) {
$cellClass = 'ship';
} else if ($board[$i][$j] == -1) {
$cellClass = 'gap';
}
echo '<td class="' . $cellClass . '"></td>';
}
echo '</tr>';
}
echo '</table>';
$output = '';
$przerwa = '<br>';
// $cos = 'statek';
// Wyświetl informacje o statkach (do celów debugowania)

echo '<div style="text-align: center;">';
$file = fopen("pliczek.txt", "a");
fwrite($file, 'KOLEJNE ZESTAWIENIE');
fwrite($file, strip_tags($przerwa) . PHP_EOL);
foreach ($ships as $ship) {
	echo 'Statek:';
	// $przerwa = 'Statek';
	// fwrite($file, 'Statek');
	
	foreach ($ship as $pos) {
		echo ' (' . $pos['x'] . ',' . $pos['y'] . ')';
		$output .= ' (' . $pos['x'] . ',' . $pos['y'] . ')';
		$output .= '<br>';
		// fwrite($file, strip_tags($cos) . PHP_EOL);
		}
	
	
	echo '<br>';
}
echo '</div>';
fwrite($file, strip_tags($output) . PHP_EOL);
fclose($file);





?>
</body>
</html>