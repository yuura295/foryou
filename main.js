const b = document.querySelector('button.btn-nggak')
b.addEventListener("mouseover", moveHover )
function moveHover(){
    const i=Math.floor(Math.random()* 250)+1;
    const j=Math.floor(Math.random()* 250)+1;
    b.style.left = i + "px"
    b.style.top = j + "px"
}

function mau() {
    alert("wahhh makasih udah nerima aku")
    alert("kalau nanti malam kamu gak ada kegiatan, telfon aku yahh")
    alert("aku tungguin nanti malam syahh")
}