document.getElementById("texto").innerHTML=" meu primerio texto via <b>JS</b>";


function dividir(valor1,valor2){
    return valor1 / valor2;
}

 document.getElementById("dividir").innerHTML= dividir(50,2);
const carro = {marca:"volkswagen",modelo:"golf", ano:"2006", motor:"1.6", tabelaFipe:"30k"};
document.getElementById("carro").innerHTML=carro;

function eventoClick(){
    //alert("psiuu alertou");
    document.body.style.backgroundColor="#fe749f";
}
function eventodblClick(){
    document.body.style.backgroundColor="#5fbdff";
}
function trocacor(){
    document.getElementById("teste").style.backgroundColor="#ffffff";
}
function voltacor(){
    document.getElementById("teste").style.backgroundColor="#fe749f";
}
function addtext(){
    let t = document.getElementById("teste");
    t.append('Funfou');
}
function limpar(){
    document.getElementById("input").value="";
}

const array=[1,2,3,4];
array.pop();
array.push("linguiça");
array.splice(1,0,"add1","add2","add3");
//document.getElementById("array").innerHTML = array.join("_");
const lista1=["feijao","arroz","macarrao","batata"];
const lista2=["linguica","toscana","bife"];
const fusao = lista1.concat(lista2);
document.getElementById("array").innerHTML = fusao;