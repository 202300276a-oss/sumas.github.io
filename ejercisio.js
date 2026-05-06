function mostrar(pregunta, respuesta){
    document.getElementById("resultado").textContent =
    pregunta + "\n\nRespuesta:\n" + respuesta;
}

// 1
function ej1(){
    let nombre="Dalia";
    mostrar("1. Declarar una variable nombre y mostrarla",
            "Nombre: " + nombre);
}

// 2
function ej2(){
    let a=5,b=3;
    mostrar("2. Suma de dos variables",
            "Resultado: " + (a+b));
}

// 3
function ej3(){
    let edad=20;
    mostrar("3. Mostrar edad",
            "Edad: " + edad);
}

// 4
function ej4(){
    let num=100;
    mostrar("4. Convertir a texto",
            num.toString());
}

// 5
function ej5(){
    const PI=3.1416;
    mostrar("5. Mostrar PI",
            PI);
}

// 6
function ej6(){
    let base=5,altura=4;
    mostrar("6. Área rectángulo",
            base*altura);
}

// 7
function ej7(){
    mostrar("7. Residuo",
            10%3);
}

// 8
function ej8(){
    let x=1;
    x++;
    mostrar("8. Incremento",
            x);
}

// 9
function ej9(){
    mostrar("9. Comparación",
            5>3);
}

// 10
function ej10(){
    let n=15;
    mostrar("10. Mayor que 10",
            n>10 ? "Sí" : "No");
}

// 11
function ej11(){
    let n=7;
    mostrar("11. Par o impar",
            n%2==0 ? "Par" : "Impar");
}

// 12
function ej12(){
    let edad=20;
    mostrar("12. Mayor de edad",
            edad>=18 ? "Sí" : "No");
}

// 13
function ej13(){
    let a=5,b=3;
    mostrar("13. Comparar con if",
            a>b ? "a es mayor" : "b es mayor");
}

// 14
function ej14(){
    let nota=14;
    mostrar("14. Clasificar nota",
            nota>=11 ? "Aprobado" : "Desaprobado");
}

// 15
function ej15(){
    let dia=3;
    let res="";
    switch(dia){
        case 1: res="Lunes"; break;
        case 2: res="Martes"; break;
        case 3: res="Miércoles"; break;
        default: res="Otro";
    }
    mostrar("15. Día de la semana", res);
}

// 16
function ej16(){
    let r="";
    for(let i=1;i<=10;i++) r+=i+" ";
    mostrar("16. For 1-10", r);
}

// 17
function ej17(){
    let suma=0;
    for(let i=1;i<=100;i++) suma+=i;
    mostrar("17. Suma 1-100", suma);
}

// 18
function ej18(){
    let r="";
    for(let i=1;i<=10;i++){
        r+=`5 x ${i} = ${5*i}\n`;
    }
    mostrar("18. Tabla del 5", r);
}

// 19
function ej19(){
    let i=10,r="";
    while(i>=1){
        r+=i+" ";
        i--;
    }
    mostrar("19. While 10-1", r);
}

// 20
function ej20(){
    let arr=["HTML","CSS","JS"];
    mostrar("20. Arreglo",
            arr.join(" - "));
}