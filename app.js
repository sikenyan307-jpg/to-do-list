const tex = document.getElementById("Tex");
let showTex = document.querySelector(".showTex");
let con = document.querySelector(".alertCon")

function stroge() {
    localStorage.setItem("text",showTex.innerHTML);
}

function showStroge() {
    showTex.innerHTML = localStorage.getItem("text");
}

showStroge();

function add() {
    if(tex.value === '') {
        let div = document.createElement("div")
        div.classList.add("alert")
        div.innerHTML = `
                            Please write something 
                          <div class="line">
                               <div class="inline"></div>
                          </div>

                         `
        con.appendChild(div)
        setInterval(() => {
            div.style.display = "none"
        },6000)
    }else{
        let div = document.createElement("div");
        div.className = "list";
        div.innerHTML = `<h1>${tex.value}</h1>
                         <button class="delet">Delet</button>`
                                        
        showTex.appendChild(div); 
        tex.value = ''           
        stroge();                   
    }
}

showTex.addEventListener("click", function(e) {
    if (e.target.tagName === "BUTTON") {
        e.target.parentElement.remove();
        stroge()
    }
})

