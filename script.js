// ===========================
// ELEMENTOS
// ===========================

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

const sword = document.getElementById("sword");
const slashLine = document.getElementById("slashLine");

const loginScreen = document.getElementById("loginScreen");
const homeScreen = document.getElementById("homeScreen");


// ===========================
// LOGIN
// ===========================

loginBtn.addEventListener("click", () => {

    // impede múltiplos cliques
    loginBtn.disabled = true;

    // espada cresce
    sword.classList.add("attack");


    // linha do corte aparece
    setTimeout(() => {

        slashLine.classList.add("active");

    }, 1700);


    // abre a tela em duas partes
    setTimeout(() => {

        loginScreen.classList.add("cut");

    }, 2000);


    // espada desaparece rapidamente
    setTimeout(() => {

        sword.style.opacity = "0";

    }, 2200);


    // mostra a home
    setTimeout(() => {

        homeScreen.classList.add("show");

    }, 2500);


    // remove completamente a tela de login
    setTimeout(() => {

        loginScreen.style.display = "none";

    }, 4000);

});


// ===========================
// SAIR
// ===========================

logoutBtn.addEventListener("click", () => {

    // esconde a home
    homeScreen.classList.remove("show");

    // mostra novamente o login
    loginScreen.style.display = "block";

    // restaura a tela
    loginScreen.classList.remove("cut");

    // restaura a espada
    sword.classList.remove("attack");

    sword.style.opacity = "1";

    // remove linha de corte
    slashLine.classList.remove("active");

    // reativa botão
    loginBtn.disabled = false;

});