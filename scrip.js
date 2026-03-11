// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

let grades = [6,7,8,10,9,9]
let teachers =["Kevin", "Keyri", "AnaLu"]
let subjects = ["Ingles", "Valores", "Informatica"]

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn

let gradeInput = document.getElementById("gradeInput");
let output = document.getElementById("output");

let showGradesBtn = document.getElementById("showGradesBtn");
let averageBtn = document.getElementById("averageBtn");
let searchGradeBtn = document.getElementById("searchGradeBtn");
let teachersBtn = document.getElementById("teachersBtn");
let bestGradeBtn = document.getElementById("bestGradeBtn")

//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.
 
// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output

output.textContent("")
botton.onclick = showGradesBtn;

    for (let i = 0; i < grades.length; i++) {
        createElement.textContent = (div);
        output.textContent(div = 6 );
        output.textContent(div = 7);
        output.textContent(div = 8);
        output.textContent(div = 10);
        output.textContent(div = 9);
        output.textContent(div = 9);
 

 
 }



//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

output.textContent("");
botton.onclick = averageBtn;


total = 0;

for (let i = 0; i < grades.length; i++) {
    const element = grades[i];
    output.textContent(grades +=0)
    
    
    output.textContent("Tu promedio es " + grades/6)
}


//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"



output.textContent("");
gradeInput = [6,7,8,10,9,9]
let found = false;

botton.onclick = searchGradeBtn;

for (let i = 0; i < grades.length; i++) {
    
    if (grades === gradeInput) {
        output.textContent = true;
    }else{
        output.textContent =("Grade not found");
    }
     
}


//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"

output.textContent("")
botton.onclick = teachersBtn;


for (let  i = "Kevin" | "Keiry" | "AnaLu"; i < teachers.length; ++ ) {
    createElement.textContent(div)
    output.textContent ("Teacher" + [i], "Materia" + subjects )
    output.textContent ("Teacher" + [i], "Materia" + subjects )
    output.textContent ("Teacher" + [i], "Materia" + subjects )
}





//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta

output.textContent ("")
botton.onclick = bestGradeBtn;

let highest = grades[0]

for (let i = 0; i < grades.length; i++) {
    const element = grades [i];
    
    if (grades > highest) {
        output.textContent = true
    } output.textContent(" La nota más alta es", grades)
}