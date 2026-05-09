<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Wynik Kreatora</title>

</head>
<body>
    <style>
		body {
			background-color: #f8f8f8;
			font-family: Arial, sans-serif;
			font-size: 16px;
			line-height: 1.5;
			margin: 0;
			padding: 0;
		}
		h1 {
			margin-top: 20px;
			text-align: center;
		}
		table {
			background-color: #fff;
			border-collapse: collapse;
			border-radius: 5px;
			box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.3);
			margin: 20px auto;
			max-width: 500px;
			padding: 20px;
			text-align: center;
		}
		th, td {
			border: 1px solid #ccc;
			padding: 10px;
		}
	</style>

    <!-- <?php
        $option = isset($_GET['wybor']) ? $_GET['wybor'] : false;
        if ($option) {
            echo htmlentities($_GET['wybor'], ENT_QUOTES, "UTF-8");
        } else {
            echo "task option is required";
            exit; 
        }
    ?> -->

    	<h1>Zestawienie danych</h1>
	<table>
		<tr>
			<th>Land Caption:</th>
			<td><?php echo isset($_GET['caption']) ? htmlspecialchars($_GET['caption']) : ''; ?></td>
		</tr>
		<tr>
			<th>Land mass:</th>
			<td><?php echo isset($_GET['maska']) ? htmlspecialchars($_GET['maska']) : ''; ?></td>
		</tr>
		<tr>
			<th>Land form:</th>
			<td><?php echo isset($_GET['wybor']) ? htmlspecialchars($_GET['wybor'], ENT_QUOTES, "UTF-8") : ''; ?></td>
		</tr>
		<tr>
			<th>Number of islands:</th>
			<td><?php echo isset($_GET['islands']) ? htmlspecialchars($_GET['islands']) : ''; ?></td>
		</tr>
		<tr>
			<th>Land surface:</th>
			<td>
                <?php 
                    if(isset($_GET['checkbox'])) {
                    $checkbox = $_GET['checkbox'];
                    foreach($checkbox as $checkbox) {
                        echo $checkbox . ", ";
                    }
                    };
                    ?></td>
		</tr>
			<th>Vegetation:</th>
			<td><?php echo isset($_GET['textarea']) ? htmlspecialchars($_GET['textarea']): ''; ?></td>
		</tr>
			<th>Temperature:</th>
			<td><?php echo isset($_GET['kolorki']) ? htmlspecialchars($_GET['kolorki']) : ''; ?></td>
		</tr>			
            <th>Climate:</th>
			<td><?php echo isset($_GET['wyborek']) ? htmlspecialchars($_GET['wyborek']) : ''; ?></td>
	</table>
</body>
</html>