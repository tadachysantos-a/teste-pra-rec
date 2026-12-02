
let grupos = [0, 0, 0, 0];
let terminou = false;

document.getElementById("sortear").onclick = function() {

    if (terminou) return;

    let sorteado = Math.floor(Math.random() * 4);

    grupos[sorteado]++;

    document.getElementById("g1").innerText = grupos[0];
    document.getElementById("g2").innerText = grupos[1];
    document.getElementById("g3").innerText = grupos[2];
    document.getElementById("g4").innerText = grupos[3];

    if (grupos[sorteado] === 10) {
        terminou = true;

        document.getElementById("resultado").innerText =
        "Grupo " + (sorteado + 1) + " venceu!";
    }
};
