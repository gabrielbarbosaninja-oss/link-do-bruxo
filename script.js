
let links = [];

function uploadZip(){

let files = document.getElementById("zipInput").files;

for(let i=0;i<files.length;i++){

let file = files[i];

let fakeLink = "https://seusite.com/uploads/" + file.name;

links.push(fakeLink);

let li = document.createElement("li");
li.innerHTML = `<a href="${fakeLink}" target="_blank">${file.name}</a>`;

document.getElementById("downloadList").appendChild(li);

}

}

function downloadTXT(){

let text = links.join("\n");

let blob = new Blob([text], {type:"text/plain"});

let a = document.createElement("a");

a.href = URL.createObjectURL(blob);

a.download = "links.txt";

a.click();

}

function copiarTudo(){

let texto = links.join("\n");

navigator.clipboard.writeText(texto);

alert("Todos os links foram copiados!");

}
