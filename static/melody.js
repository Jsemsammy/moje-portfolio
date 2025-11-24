
function vypis(text) {
    const vystup = document.getElementById('vystup');
    const p = document.createElement('p');
    p.textContent = text;
    vystup.appendChild(p);
}


function spustitCviceni() {
    if (true) {
        let x = 100; 
        vypis("Uvnitř bloku: x = " + x); 
    }
    
}

function pretypovani() {
    let text1 = "42abc";
    let cislo1 = Number(text1); 
    let cislo2 = parseInt(text1); 

    vypis("Number('42abc') = " + cislo1); 
    vypis("parseInt('42abc') = " + cislo2); 
}


function spocitejObvod(polomer) {
    const PI = 3.14159;
    return 2 * PI * polomer;
}

function obvodKruhu() {
    let polomer = 5;
    let obvod = spocitejObvod(polomer);
    vypis("Obvod kruhu s poloměrem " + polomer + " je " + obvod);
}


document.getElementById('spustitBtn').addEventListener('click', () => {
    spustitCviceni();
    pretypovani();
    obvodKruhu();
});
