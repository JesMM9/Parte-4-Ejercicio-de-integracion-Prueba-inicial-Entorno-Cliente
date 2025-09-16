//a)
let tareas = [];

//b)
let tarea1 = "Hacer la compra";
tareas.push(tarea1);

let tarea2 = "Sacar la basura";
tareas.push(tarea2);

//c)
for (let i=0; i<tareas.length;){
    console.log(i+1+""+tareas[i]);
}

//d)
tareas.pop(tareas[1]);