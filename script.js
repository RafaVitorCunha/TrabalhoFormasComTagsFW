const tela = document.getElementsByTagName("tela")[0];
const canvas = document.createElement("canvas");
tela.appendChild(canvas);
canvas.width = tela.getAttribute("largura");
canvas.height = tela.getAttribute("altura");
canvas.style = "border:1px solid black";
const ctx = canvas.getContext('2d');

for (const arc of document.getElementsByTagName("arco")) {
    let x = parseFloat(arc.getAttribute("px")) || 20;
    let y = parseFloat(arc.getAttribute("py")) || 20;
    let r = parseFloat(arc.getAttribute("raio")) || 20;
    let angIni = parseFloat(arc.getAttribute("angIni")) || 0;
    let angFim = parseFloat(arc.getAttribute("angFim")) || Math.PI * 2;
    let cor = arc.getAttribute("cor") || "green";

    ctx.beginPath();
    ctx.arc(x, y, r, angIni, angFim, false);
    ctx.fillStyle = cor;
    ctx.fill();
    ctx.strokeStyle = 'black';
    ctx.stroke();
    ctx.closePath();
}

for (const rect of document.getElementsByTagName("retangulo")) {
    let x = parseFloat(rect.getAttribute("px")) || 0;
    let y = parseFloat(rect.getAttribute("py")) || 0;
    let largura = parseFloat(rect.getAttribute("largura")) || 50;
    let altura = parseFloat(rect.getAttribute("altura")) || 30;
    let cor = rect.getAttribute("cor") || "blue";

    ctx.fillStyle = cor;
    ctx.fillRect(x, y, largura, altura);
    ctx.strokeStyle = "black";
    ctx.strokeRect(x, y, largura, altura);
}

//Polígonoss
for (const poly of document.getElementsByTagName("poligono")) {
    let lados = parseInt(poly.getAttribute("lados")) || 3;
    let cx = parseFloat(poly.getAttribute("px")) || 200;   
    let cy = parseFloat(poly.getAttribute("py")) || 200;   
    let r = parseFloat(poly.getAttribute("raio")) || 50;   
    let cor = poly.getAttribute("cor") || "orange";
    let rot = parseFloat(poly.getAttribute("rotacao")) || 0; //  é em radianos

    ctx.beginPath();
    for (let i = 0; i < lados; i++) {
        let ang = (2 * Math.PI / lados) * i + rot;
        let x = cx + r * Math.cos(ang);
        let y = cy + r * Math.sin(ang);
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.closePath();
    ctx.fillStyle = cor;
    ctx.fill();
    ctx.strokeStyle = "black";
    ctx.stroke();
}
