
function showAlert() {
    alert("Link clicked!");}



    function showMsg() {
    alert("Thanks for clicking image");
}



function deleteRow(btn) {
    let row = btn.parentNode.parentNode;
    row.remove();}


    function changeImg(img) {
    img.src = "images 2.avif";
}

function resetImg(img) {
    img.src = "images.avif";
}




let num = 0;

function increase() {
    num++;
    document.getElementById("count").innerHTML = num;
}

function decrease() {
    num--;
    document.getElementById("count").innerHTML = num;
}