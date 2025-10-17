let currentDiapoIndex = 1; // première image 
const diapos = document.querySelectorAll(".diapo");

document.querySelector('.precedent').addEventListener('click', () => {
    showDiapo(currentDiapoIndex = currentDiapoIndex - 1);
    //showDiapo(diapoIndex -= diapoIndex);
});

document.querySelector('.suivant').addEventListener('click', () => {
    showDiapo(currentDiapoIndex = currentDiapoIndex + 1);
    //showDiapo(diapoIndex += diapoIndex);
})

function showDiapo(currentDiapoIndexParametre) {
    console.log(currentDiapoIndexParametre);
    

    diapos.forEach(
        (diapo) => {diapo.style.display = "none"}
    );

    if (currentDiapoIndexParametre >= diapos.length) {
        currentDiapoIndex = 0;
        currentDiapoIndexParametre = 0;
    } else if (currentDiapoIndexParametre < 0) {
        currentDiapoIndex = diapos.length -1;
    } 
    // else {
    //     currentDiapoIndex = currentDiapoIndexParametre;
    // }
    
    diapos[currentDiapoIndex].style.display = "block";
    console.clear();
    console.log("longueur du tableau des diapos => " + diapos.length);
    
    console.log("currentDiapoIndex: " + currentDiapoIndex);
    
    
}

showDiapo(currentDiapoIndex);