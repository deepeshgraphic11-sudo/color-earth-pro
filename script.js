let colorsDiv = document.getElementById("colors");
let historyDiv = document.getElementById("history");

// INIT COLORS
function addColor(value="#ff0000"){
    let input = document.createElement("input");
    input.type = "color";
    input.value = value;
    colorsDiv.appendChild(input);
}
addColor("#ff0000");
addColor("#0000ff");

// ANGLE
let angle = document.getElementById("angle");
let angleVal = document.getElementById("angleVal");

angle.oninput = () => {
    angleVal.innerText = angle.value;
};

// GET COLORS
function getColors(){
    return [...document.querySelectorAll("#colors input")].map(i=>i.value);
}

// GENERATE
function generate(){
    let colors = getColors();
    let type = document.getElementById("type").value;

    let gradient;
    if(type==="linear")
        gradient = `linear-gradient(${angle.value}deg, ${colors.join(",")})`;
    else if(type==="radial")
        gradient = `radial-gradient(circle, ${colors.join(",")})`;
    else
        gradient = `conic-gradient(${colors.join(",")})`;

    let output = document.getElementById("output");
    output.style.background = gradient;

    document.getElementById("code").value = gradient;

    saveGradient(gradient);
}

// RANDOM
function randomGradient(){
    document.querySelectorAll("#colors input").forEach(input=>{
        input.value = "#" + Math.floor(Math.random()*16777215).toString(16);
    });
    generate();
}

// COPY
function copyCSS(){
    navigator.clipboard.writeText(document.getElementById("code").value);
    alert("Copied!");
}

// DOWNLOAD
function downloadImage(){
    html2canvas(document.getElementById("output")).then(canvas=>{
        let link = document.createElement("a");
        link.download = "gradient.png";
        link.href = canvas.toDataURL();
        link.click();
    });
}

// DARK MODE
function toggleMode(){
    document.body.classList.toggle("light");
}

// IMAGE UPLOAD
document.getElementById("imageUpload").onchange = function(e){
    let reader = new FileReader();
    reader.onload = function(){
        document.getElementById("output").style.backgroundImage =
            `url(${reader.result})`;
    };
    reader.readAsDataURL(e.target.files[0]);
};

// SAVE HISTORY
function saveGradient(gradient){
    let div = document.createElement("div");
    div.style.background = gradient;

    div.onclick = ()=>{
        document.getElementById("output").style.background = gradient;
        document.getElementById("code").value = gradient;
    };

    historyDiv.appendChild(div);
}

// PALETTE
function generatePalette(){
    let palette = document.getElementById("palette");
    palette.innerHTML = "";

    for(let i=0;i<5;i++){
        let color = "#" + Math.floor(Math.random()*16777215).toString(16);
        let div = document.createElement("div");
        div.style.background = color;
        palette.appendChild(div);
    }
}