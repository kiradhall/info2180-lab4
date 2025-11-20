document.addEventListener("DOMContentLoaded", () => {
    var btn = document.querySelector("button");
    var httpRequest = new XMLHttpRequest(); 
    var url = "http://localhost/info2180-lab4/superheroes.php";
    var result = document.getElementById("result");
    let message;
    let search;
   
    httpRequest.open('GET', url);
    httpRequest.send();
        
    btn.addEventListener("click", function(event) {
        event.preventDefault();
        var x = 0;
        message = httpRequest.responseText;
        search = document.getElementById("text").value;
        let myDiv;
        let alias;
        let name;
            
        result.innerHTML = message;
            
        var desc = document.querySelectorAll('#result > div');

        if (search == ""){
        result.classList.add('found');
        
        desc.forEach((div) => {
            x += 1;
            var id = x.toString();
            var myDiv = document.getElementById(id)
            myDiv.remove();
        })
        } else {
        result.classList.add('found');
        var myUl = document.getElementById("list");
        myUl.remove();
        search = search.toLowerCase();

        desc.forEach((div) => {     
            x += 1;
            var id =x.toString();
            myDiv = document.getElementById(id);      
            alias = myDiv.querySelector('h3').textContent.toLowerCase();
            name = myDiv.querySelector("h4").textContent.toLowerCase();;
            var aka = "a.k.a " + search;

            if (alias != search && name != aka ){
            myDiv.remove()
            }
        })

        if (result.children.length === 0){
            console.log(result);
            var newH2 = document.createElement('h3');
            result.classList.remove('found');
            newH2.textContent = "SUPERHERO NOT FOUND  ";
            result.classList.add('not-found');
            result.appendChild(newH2); 
        }
        }
    });
});

