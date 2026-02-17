const container= document.querySelector("#container");

function createSquares(numPerFila){
    container.innerHTML = "";               // esborra quadrats antics
    const squareSize = 960 / numPerFila;    // mida de cada quadrat
    
    for(let i = 0; i < numPerFila * numPerFila; i++){
        const div = document.createElement("div");
        div.className = "grid";
        div.style.width = `${squareSize}px`;
        div.style.height = `${squareSize}px`;

        // efectes de color al passar el ratolí
        div.addEventListener("mousemove", () => {
            div.style.backgroundColor = "green";
        });
        div.addEventListener("mouseleave", () => {
            div.style.backgroundColor = "";
        });

        container.appendChild(div);
    }
}



const button = document.createElement("button");
alerta = document.querySelector("#alerta");
button.className="button";
button.textContent="Nova quadricula";
alerta.appendChild(button);
button.addEventListener("click",() =>{
    let resultat =prompt("Introdueix la nova cuadricula");
    if (resultat > 100){
        alert("La quadricula ha de ser mes petita que 100");
    }
    container.innerHTML="";
    createSquares(resultat);
});



createSquares(16);