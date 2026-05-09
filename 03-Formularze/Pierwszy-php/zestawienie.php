<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <fieldset><b>Zestawienie Szczegółowe</b></fieldset>
    <table>
            <tr>
                <th>Month</th>
                <th>Savings</th>
            </tr>
            <tr>
                <td id="jedyneczka">January</td>
                <td>$100</td>
            </tr>
            <tr>
                <td id="jedyneczka">February</td>
                <td>$80</td>
            </tr>
        </table>

  <script>
    var rev = "fwd";
    function titlebar(val){
        var msg  = "Zestawienie gotówki";
        var res = " ";
        var speed = 300;
        var pos = val;
        msg = msg;
        var le = msg.length;
        if(rev == "fwd"){
            if(pos < le){
                pos = pos+1;
                scroll = msg.substr(0,pos);
                document.title = scroll;
                timer = window.setTimeout("titlebar("+pos+")",speed);
            }
            else {
                rev = "bwd";
                timer = window.setTimeout("titlebar("+pos+")",speed);
            }
        }
        else {
            if(pos == le) {
                pos = 0
                scrol = msg.substr(0,pos);
                document.title = scrol;
                timer = window.setTimeout("titlebar("+pos+")",speed);
                rev = "fwd";
                timer = window.setTimeout("titlebar("+pos+")",speed);
            }
            else {
                pos = pos-1;
                scroll = msg.substr(0,pos);
                document.title = scroll;
                timer = window.setTimeout("titlebar("+pos+")",speed);
            }
        }
    }
    titlebar(0);
</script>
    
</body>
</html>