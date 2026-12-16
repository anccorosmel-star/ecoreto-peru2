const retos = [
  {emoji:"🧴",nombre:"Botella de plástico vacía",pista:"Es un envase de plástico. Si está limpio y seco, puede aprovecharse.",tipo:"aprovechables",explica:"¡Correcto! Las botellas de plástico limpias y secas van al contenedor verde."},
  {emoji:"🍌",nombre:"Cáscara de plátano",pista:"Es un resto natural de alimento.",tipo:"organicos",explica:"¡Bien! Las cáscaras y restos de comida son residuos orgánicos: contenedor marrón."},
  {emoji:"🪫",nombre:"Pila usada",pista:"Puede contener sustancias que dañan el ambiente.",tipo:"peligrosos",explica:"¡Exacto! Las pilas son residuos peligrosos. Guárdalas separadas y llévalas a un punto de acopio."},
  {emoji:"🧻",nombre:"Papel higiénico usado",pista:"Aunque sea papel, ya no puede recuperarse como papel limpio.",tipo:"no-aprovechables",explica:"¡Correcto! Los residuos sanitarios usados van al contenedor negro."},
  {emoji:"🥫",nombre:"Lata de conserva vacía",pista:"Es un envase metálico que puede recuperarse.",tipo:"aprovechables",explica:"¡Muy bien! Las latas y otros metales aprovechables van al contenedor verde."},
  {emoji:"🍂",nombre:"Hojas secas del jardín",pista:"Provienen de plantas y pueden convertirse en compost.",tipo:"organicos",explica:"¡Así es! Las hojas secas y restos de poda son orgánicos: contenedor marrón."},
  {emoji:"💊",nombre:"Medicamento vencido",pista:"No debe mezclarse con la basura común ni tirarse al desagüe.",tipo:"peligrosos",explica:"¡Correcto! Los medicamentos vencidos son peligrosos. Busca un punto de recolección autorizado."},
  {emoji:"🍬",nombre:"Envoltura metalizada de golosina",pista:"Es una envoltura compuesta/metalizada difícil de aprovechar.",tipo:"no-aprovechables",explica:"¡Bien! El papel metalizado o encerado se considera no aprovechable: contenedor negro."},
  {emoji:"📦",nombre:"Caja de cartón limpia y seca",pista:"Es papel/cartón que puede reciclarse si está limpio y seco.",tipo:"aprovechables",explica:"¡Excelente! El cartón limpio y seco va al contenedor verde."},
  {emoji:"🥬",nombre:"Restos de verduras",pista:"Son restos de preparación de alimentos.",tipo:"organicos",explica:"¡Correcto! Los restos de verduras son orgánicos y van al contenedor marrón."},
  {emoji:"💡",nombre:"Foco ahorrador roto",pista:"Algunas lámparas contienen componentes que requieren manejo especial.",tipo:"peligrosos",explica:"¡Exacto! Las lámparas y luminarias se consideran residuos peligrosos. No las mezcles con otros residuos."},
  {emoji:"☕",nombre:"Taza de cerámica rota",pista:"No es vidrio reciclable común; es un material cerámico.",tipo:"no-aprovechables",explica:"¡Correcto! Los cerámicos se consideran no aprovechables y van al contenedor negro."}
];
const nombres = {"aprovechables":"Verde · Aprovechables","no-aprovechables":"Negro · No aprovechables","organicos":"Marrón · Orgánicos","peligrosos":"Rojo · Peligrosos"};
let indice=0, puntos=0, respondido=false;
const $ = id => document.getElementById(id);
const botones = [...document.querySelectorAll(".answer")];
function mostrarReto(){
  const r=retos[indice]; respondido=false;
  $("questionCount").textContent=`Reto ${indice+1} de ${retos.length}`;
  $("score").textContent=puntos;
  $("progressBar").style.width=`${(indice/retos.length)*100}%`;
  $("wasteEmoji").textContent=r.emoji; $("wasteName").textContent=r.nombre; $("wasteHint").textContent=r.pista;
  $("feedback").textContent="Selecciona el contenedor que corresponda."; $("feedback").className="feedback";
  $("nextButton").disabled=true; $("nextButton").textContent=indice===retos.length-1?"Ver resultado →":"Siguiente reto →";
  botones.forEach(b=>{b.disabled=false;b.classList.remove("correct","wrong")});
}
function responder(tipo){
  if(respondido)return; respondido=true;
  const r=retos[indice], acierto=tipo===r.tipo;
  if(acierto)puntos+=10;
  botones.forEach(b=>{b.disabled=true;if(b.dataset.bin===r.tipo)b.classList.add("correct");else if(b.dataset.bin===tipo&&!acierto)b.classList.add("wrong")});
  $("score").textContent=puntos;
  $("feedback").textContent=(acierto?"⭐ ¡Respuesta correcta! ":"💡 No exactamente. La respuesta es "+nombres[r.tipo]+". ")+r.explica;
  $("feedback").className="feedback "+(acierto?"good":"bad"); $("nextButton").disabled=false;
}
botones.forEach(b=>b.addEventListener("click",()=>responder(b.dataset.bin)));
$("nextButton").addEventListener("click",()=>{
  if(indice<retos.length-1){indice++;mostrarReto()}else terminar();
});
function terminar(){
  $("gamePanel").classList.add("hidden"); $("resultPanel").classList.remove("hidden");
  $("progressBar").style.width="100%"; $("finalScore").textContent=puntos;
  const porcentaje=puntos/120;
  $("resultTitle").textContent=porcentaje===1?"¡Eres un guardián del reciclaje!":porcentaje>=.7?"¡Muy buen trabajo!":"¡Sigue practicando!";
  $("resultMessage").textContent=porcentaje===1?"¡Lograste todos los aciertos! Ya conoces muy bien cómo separar los residuos.":porcentaje>=.7?"Tienes una buena base. Repasa los contenedores y vuelve a intentarlo.":"Cada intento enseña algo nuevo. Revisa la guía de colores y vuelve a jugar.";
  let mejor=Number(localStorage.getItem("ecoretoMejor")||0);
  if(puntos>mejor){mejor=puntos;localStorage.setItem("ecoretoMejor",String(mejor))}
  $("bestScoreText").textContent=`Tu mejor puntaje guardado en este dispositivo: ${mejor} puntos.`;
}
$("restartButton").addEventListener("click",()=>{indice=0;puntos=0;$("resultPanel").classList.add("hidden");$("gamePanel").classList.remove("hidden");mostrarReto()});
mostrarReto();
