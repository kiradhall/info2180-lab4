document.addEventListener("DOMContentLoaded", () => {
    var btn = document.querySelector("button");
    var httpRequest = new XMLHttpRequest();
    var result = document.getElementById("result");
    var Originalresult = result.textContent;
    var url = "http://localhost/info2180-lab4/superheroes.php";

    httpRequest.open('GET', url);
    httpRequest.send();
        
    btn.addEventListener("click", function(event) {
        event.preventDefault();
        var message = httpRequest.responseText;
        alert(message);
    });

});
