

var novaTarefa=(tarefa,objeto)=>{
    var ul=document.getElementById("listas");
    var li=document.createElement("li");
     var button=document.createElement("button");
      button.onclick=()=>{concluirTarefa(tarefa.id,button,tarefa.checked);
          
        }
         button.textContent="Concluir";
        button.className="button1"
        if(tarefa.checked==true){
            button.className="button2";
            checandoValor(true)
            button.textContent="";
        }

      

    li.id=tarefa.id
    ul.appendChild(li)
    li.appendChild(objeto)
    li.appendChild(button)
    return objeto
      
}

var cont=0;
var receber=()=>{
  var banco= JSON.parse(window.localStorage.getItem("gaio"));
  return banco?banco:[];
}

var setar=(tarefas)=>{
    window.localStorage.setItem("gaio",JSON.stringify(tarefas))
}


var removerTarefa=()=>{
  var tarefas=receber()
   var apagar= tarefas
    .filter(({checked})=>checked)
    .map(({id})=>id)

    console.log(apagar)
    var update=tarefas.filter(({checked})=>checked==false)//estou atualizando o valor da minha lista tarefa apenas com os valores que n foram apagados estes são aqueles com o checked false
        setar(update)
   
    apagar.forEach((task)=>{

        document
        .getElementById("listas")
        .removeChild(document.getElementById(task));
        checandoValor(false)
         adicionarContador();
        
    })
   
}

var atualizarHora=()=>{
   
const data = new Date();
var dias= data.toLocaleDateString()
const horaBrasil = data.toLocaleTimeString('pt-BR', {
  timeZone: 'America/Sao_Paulo',
  hour12: false,
  hour: '2-digit',
  minute: '2-digit',

});
return (dias+" "+horaBrasil)}


var concluirTarefa=(tid,button,checked)=>{
    var tarefas= receber()
 var label=document.getElementById(tid+"-label");
   label.style.textDecoration = "line-through";
   label.style.color="#8F98A8";
     button.className="button2";
            button.textContent="";

    var update=tarefas.map((task)=>{
        if(parseInt(task.id)==parseInt(tid)){return {...task,checked:true}
    
    }
        else return task
    })
     setar(update)
     checandoValor(true)

     
   
            

     
console.log(tarefas)
   

}





var getTarefaObject=({id,desciption,etiqueta})=>{

    var label=document.createElement("label");
    var div=document.createElement("div");
    var p=document.createElement("p")
        p.textContent=etiqueta;
        label.textContent=desciption
        label.id=id+"-label";

        div.id=id+"-div";

        div.appendChild(label)
        div.appendChild(p)

        return div


}

var novoId=()=>{
    var tarefas=receber()
    var id=tarefas[tarefas.length-1]?.id;
    return id?id+1:1;
}

valorTarefas=(event)=>{
   
    var desciption=document.getElementById("tarefa").value
    var etiqueta=document.getElementById("etiqueta").value+" Criado:" +atualizarHora()

    document.getElementById("tarefa").value=""
    document.getElementById("etiqueta").value=""
    var id=novoId()
    return {id,desciption,etiqueta}
}

var checandoValor=(evento)=>{
var cont1=document.getElementById("checadas")
    if(evento==true){cont++
        cont1.textContent=cont;
    }
    else {cont-- 
        cont1.textContent=cont}
}
 var adicionarContador=()=>{
    var tarefas=receber();
    var cont=document.getElementById("tarefas")
    cont.textContent=tarefas.length
   
}

var getValores=(event)=>{
  event.preventDefault();
  var pegarTarefaEtiqueta=valorTarefas(event)
  var {id,desciption,etiqueta}=pegarTarefaEtiqueta;
  var atualizarTarefa=getTarefaObject(pegarTarefaEtiqueta)
  novaTarefa(pegarTarefaEtiqueta,atualizarTarefa)
    var tarefas=receber()
        var update=[...tarefas,{id:pegarTarefaEtiqueta.id,desciption:pegarTarefaEtiqueta.desciption,etiqueta:pegarTarefaEtiqueta.etiqueta,checked:false}]
   
    setar(update)
 adicionarContador()

} 






window.onload=function(){
    var formulario=document.getElementById("formulario");
    formulario.addEventListener("submit",getValores,atualizarHora);


    var tarefas=receber()
     tarefas.forEach((array)=>{
       
        var checkbox=getTarefaObject(array)
        novaTarefa(array,checkbox)

         adicionarContador()
      
    

      
     
     



    })

}









