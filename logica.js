let nombre=document.getElementById("nombre")
let dpi=document.getElementById("dpi")
let correo=document.getElementById("correo")
let boton=document.getElementById("boton")
let caja=document.getElementById("caja")
boton.addEventListener("click", resultado)

let arreglo=[]

function resultado(){

    let nombre2=nombre.value
    let dpi2=Number(dpi.value)
    let correo2=correo.value 
  

    let Personas = {

        G1: nombre2,
        G2: dpi2,
        G3: correo2,
      
    }

    arreglo.push(Personas)

    caja.innerHTML = caja.innerHTML + 
    `<div>
    <p>${Personas.G1}</p>
     <p>${Personas.G2}</p>
      <p>${Personas.G3}</p>
     
      <hr><hr>

    </div>`
}



 