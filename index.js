//1.1
console.log("Bonjour Javascript");
//1.2
const nom = `Javascript`;
const number= 2024;
const valeur = true;
console.log(nom);
console.log(number);
console.log(valeur);   
//1.3
console.log(typeof valeur);
console.log(typeof nom);
console.log(typeof number);
//1.4
const a= 15;
const b= 27;
console.log(a+b);
const c= 100;
const d= 43;
console.log(c-d);
const e= 8;
const f= 9;
console.log(e*f);
const g= 81;
const h= 9;
console.log(g/h);
//1.5
const age = 25;
console.log(`J'ai ${age} ans`);
//1.7
const x = 10;
const y = 5;
const z = 3;
const o = 8;
const result = (x+y)*z-o;
console.log(result);

//Variables et types de données
//2.1
let numero= 30;
console.log(numero);
//2.2
const PI= 3.14159;
console.log(PI);
//2.3
let score=0;
score= score + 10;
score= score + 5;
console.log(score);
//2.4
let string=`Ceci est une chaîne de caractères`
console.log(typeof string);
let nbr=2005;
console.log(typeof nbr);
let bool= true;
console.log(typeof bool);
let undef= undefined;
console.log(typeof undef);
let nulle= null;
console.log(typeof nulle);
//2.5
const nmbre='123';
let converti= Number(nmbre);
converti=converti + 77;
console.log(converti);
//2.6
let chain="texte";
chain=Boolean(chain)
console.log("2.6:");
console.log(chain);
let zero=0;
zero=Boolean(zero);
console.log(zero);
let un=1;
un=Boolean(un);
console.log(un);
let comment=""
comment=Boolean(comment);
console.log(comment);
let nul=null;
nul=Boolean(nul);
console.log(nul);
let und=undefined;
und=Boolean(und);
console.log(und);
//2.7
let nbr1=7.89;
let nbr2=-7.89;
nbr1= Math.floor(nbr1);
console.log("2.7:");
console.log(nbr1);
nbr2= Math.floor(nbr2);
console.log(nbr2);
//2.8
let variable="globale";
console.log("2.8:")
{
    let variable="locale";
    console.log("variable:"+variable);
}
console.log("variable:"+variable);
//2.9

//Operateurs
//3.2
const a1= 23;
const b1= a1%2;
if(b1===0){
    console.log("a1 est pair");
}
else{
    console.log("a1 est impair");
}
//3.3
let nbr3= 5;
nbr3=nbr3**3
console.log(nbr3);
let nbr4=10;
nbr4=nbr4**0;
console.log(nbr4);
//3.4
const l=":5";
const m=5
if(l===m){
    console.log("true")
}else{
    console.log("false")
}
//3.5
let nbr5=50;
if(nbr5===50){
    // var num1=20;
    // let num2=10;
    // console.log(num1);
    // console.log(num2);
    console.log("=== compare les valeurs et les types de données");
}
else if(nbr5==50){
    console.log("== compare les valeurs sans tenir compte du type de données");
}
// console.log(num2);
// 3.6
let nbr6= 10;
let nbr7= 5;
console.log("3.6:");
if(nbr6>nbr7){
    console.log("nbr6 est plus grand que nbr7");
}
nbr6=nbr6-7;
nbr7=nbr7-2;
if(nbr6<=nbr7){
    console.log("nbr6 est plus petit ou égal à nbr7");
}
nbr6=nbr6-2;
nbr7=nbr7+4;
if(nbr6>=nbr7){
    console.log("nbr6 est plus grand ou égal à nbr7");
}else{
    console.log(`Faux car ${nbr7} est plus grand que ${nbr6}`);
}
nbr6=15;
nbr7=15;
if(nbr6!==nbr7){
    console.log("nbr6 et nbr7 sont différents");
}else{
    console.log("nbr6 et nbr7 sont égaux");
}
// 3.7 et 3.8
const bool1= true;
const bool2= false;
if(bool1 && bool2==true){
    console.log("Les deux conditions sont vraies");
}else if(bool1 || bool2==true){
    console.log("Au moins une des conditions est vraie");
}
// 3.9
// let bool3= true;
// let bool4= !bool3;
// console.log("3.9:");
// console.log(bool3);
// console.log(bool4);
let bool3=0;
let bool4=!!bool3;
console.log(bool3);
console.log(bool4);

//3.10
console.log("3.10:")
let ages=17;
if ( ages>=18){
    console.log("Majeur");
} else{
    console.log("Mineur")
}
//3.10.ternaire
console.log("3.10.ternaire:");
let age1=20;
let message= age1 >=18 ? "Majeur" : "Mineur";
console.log(message);

//3.11
console.log("3.11:");
let numb= 5;
let message1=numb >=90? "A": numb>=75? "B": numb>=60? "C": "F";
console.log(message1);

//4.1
let nombre1 = 8;
if (nombre1 >= 0) {
    console.log("Nombre positif");
}

//4.2
let nombre2 = 7;
console.log("4.2:");
if (nombre2 % 2 === 0) {
    console.log("Pair");
} else {
    console.log("Impair");
}

//4.3
let temperature = 38;
console.log("4.3:");
if (temperature < 0) {
    console.log("Gelé");
} else if (temperature >= 0 && temperature <= 15) {
    console.log("Froid");
} else if (temperature >= 16 && temperature <= 25) {
    console.log("Tempéré");
} else {
    console.log("Chaud");
}

//4.4
let nombre3 = 15;
console.log("4.4:");
if (nombre3 >= 10) {
    if (nombre3 <= 20) {
        console.log("Le nombre est dans l'intervalle 10-20");
    } else {
        console.log("Le nombre est supérieur à 20");
    }
} else {
    console.log("Le nombre est inférieur à 10");
}

//4.5
console.log("4.5:");
let valeursFalsy = [0, "", null, undefined, false, NaN];
for (let valeur of valeursFalsy) {
    if (!valeur){
        console.log(valeur, "=> Falsy");
    }
}

//4.6
let valeursTruthy = [1, "texte", [], {}, -1];

for (let valeur of valeursTruthy) {
    if (valeur) {
        console.log(valeur, "=> Truthy");
    }
}

//4.7
console.log("4.7:");
let jour = 5;
switch (jour) {
    case 1:
        console.log("Lundi");
        break;
    case 2:
        console.log("Mardi");
        break;
    case 3:
        console.log("Mercredi");
        break;
    case 4:
        console.log("Jeudi");
        break;
    case 5:
        console.log("Vendredi");
        break;
    case 6:
        console.log("Samedi");
        break;
    case 7:
        console.log("Dimanche");
        break;
    default:
        console.log("Numéro invalide");
}

//4.8
console.log("4.8:");
let note = "B";
switch (note) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Très bien");
        break;
    case "C":
        console.log("Bien");
        break;
    case "D":
        console.log("Passable");
        break;
    case "F":
        console.log("Échec");
        break;
    default:
        console.log("Note invalide");
}

//4.9
console.log("4.9:")
let valeurs = 1;
switch (valeurs) {
    case 1:
        console.log("Case 1");
    case 2:
        console.log("Case 2");
    case 3:
        console.log("Case 3");
    default:
        console.log("Fin du switch");
}

//4.10
console.log("4.10:")
let jourSemaine = "lundis";
switch (jourSemaine.toLowerCase()) {
    case "samedi": case "dimanche":
        console.log("Week-end");
        break;
    case "lundi": case "mardi": case "mercredi": case "jeudi": case "vendredi":
        console.log("Jour de semaine");
        break;
    default:
        console.log("Jour invalide");
}

//Boucles
//5.1
console.log("5.1:");
let nombre = 10;
if (nombre > 0) {
    console.log("Nombre positif");
} else if (nombre < 0) {
    console.log("Nombre négatif");
} else {
    console.log("Zéro");
}

//5.2
//Pas trop compris, besoin d'explications
console.log("5.2:");
for (i=0, i<=10, i--)

//6-Fonctions
//6-1
console.log("6-1:")
function direBonjour(){
    console.log("Bonjour !");
}
direBonjour();

//6-2
console.log("6-2:")
function saluer(nom){
    console.log("Bonjour " + nom + " !");
}
saluer("Davina");

//6-3
console.log("6-3:")
function addition(a, b){
    return a+b;
}
console.log("Le resultat est: " + addition(5, 10));

//6-4
console.log("6-4:")
function multiplier(a, b=2){
    return a*b;
}
console.log("Le resultat est: " + multiplier(10));

//6-5
console.log("6-5:")
const carre = function(a){
    return a*a;
}
console.log("Le resultat est: " + carre(5));

//6-6
console.log("6-6:")
const carrée = (n) => n*n;
console.log("Le resultat est: " + carrée(10));

//6-7
console.log("6-7:")
function take(nom, age){
    return `Je m'appelle ${nom} et j'ai ${age} ans.`;
}
console.log(take("Davina", 20));

//6-8
//Pas trop compris, besoin d'explications
console.log("6-8:")
function executerAction(callback){
    callback();
}
executerAction(() => {
    console.log("Action exécutée !");
});

//6-9
//Pas trop compris, besoin d'explications
console.log("6-9:")
function traiterNombre(n, fn){
    return fn(n);
}

//6-10
//Pas trop compris, besoin d'explications
console.log("6-10:")
function mapperTableau(){

}

//6.11 - 6.12
//Pas trop compris, besoin d'explications

//7-Tableaux et Objects
//7.1
console.log("7.1:");
const prenoms=['Davina', 'Christine', 'Benoit', 'Grace', 'Choupinette']
console.log(prenoms.length);
console.log(prenoms);

//7.2
console.log("7.2");
let tab=[];
tab.push('rouge', 'bleu', 'violet');
console.log(tab)

//7.3
console.log("7.3");
const tableau=[1,3,9,12,15,18];
// tableau.filter(nombre => nombre>10);
// console.log(tableau)
console.log(tableau);
const results = tableau.filter(n=> n>10);
console.log(results);
//7.3.essai
console.log("7.3.essai");
const tableau0=['rouge', 'bleu', 'vert', 'orange', 'blanc'];
const result0 = tableau0.filter(couleur => couleur.length===4);
console.log(result0);

//7.4
console.log("7.4");
const tableau2 = [1, 2, 3, 4, 5];
console.log(tableau2);
const results2 = tableau2.map(n => n * n);
console.log(results2);

//7.5
console.log("7.5");
const tableau3 = [10, 20, 30, 40, 50];
console.log(tableau3);
const sum = tableau3.reduce((a, n) => a + n, 0);
console.log(sum);
//7.5.essaie
console.log("7.5.essaie");
const tableau3Essai = [5, 10, 15, 20, 25];
let sumEssai = 0;
for(i=0; i<tableau3Essai.length; i++){
    sumEssai = sumEssai + tableau3Essai[i];
}
console.log(sumEssai);


//7.6
console.log("7.6");
const tableau4 = [2, 3, 4, 5];
console.log(tableau4);
const prod = tableau4.reduce((acc, n) => acc * n, 1);
console.log(prod);

//7.7
console.log("7.7");
const tableau5 = [45, 12, 78, 3, 90, 23];
console.log(tableau5);
const ordre = tableau5.sort((a, b) =>  b - a);
console.log(ordre);

//7.8
console.log("7.8");
const tableau6 = ['zèbre', 'chat', 'abeille', 'chien'];
console.log(tableau6);
const tri = tableau6.sort();
console.log(tri);

//7.9
console.log("7.9");
const tableau7 = [5, 12, 8, 130, 44];
console.log(tableau7);
const first = tableau7.find(n => n>100);
console.log(first);

//7.10 
const nombres = [1, 3, 7, 8, 9, 12];
const indexPair = nombres.findIndex(n => n % 2 === 0);
console.log("Index du premier nombre pair :", indexPair); 


//7.11
const lettres = ['A', 'B', 'C'];
lettres.forEach((elem, index) => {
    console.log(`Index ${index} : ${elem}`);
});


//7.12 
const tableau8 = [1, 2, 3, 4, 5, 6];

const sommeFinale = tableau8
    .filter(n => n % 2 === 0)  
    .map(n => n * 2)            
    .reduce((acc, val) => acc + val, 0);

console.log("Somme finale :", sommeFinale);


//7.13 
const personne = {
    nom: "Alice",
    age: 30,
    ville: "Paris"
};

console.log("Nom :", personne.nom);
console.log("Age :", personne.age);
console.log("Ville :", personne.ville);


//7.14
const voiture = {
    marque: "Toyota",
    annee: 2022,

    afficherInfo() {
        console.log(`Marque : ${this.marque}, Année : ${this.annee}`);
    }
};

voiture.afficherInfo();


//7.15
const compteur = {
    valeur: 0,
    incrementer() {
        this.valeur++;
        console.log("Valeur actuelle :", this.valeur);
    }
};
compteur.incrementer();
compteur.incrementer();


// // Exercice 7.16
// const chiffres = [10, 20, 30, 40];
// const [c, d, ...reste] = chiffres;
// console.log("c :", c);       
// console.log("d :", d);       
// console.log("Reste :", reste); 


//7.17 
const utilisateur = {
    nom: "Alice",
    age: 30,
    ville: "Paris"
};
const { nam, ag } = utilisateur;
console.log("Nom :", nam);
console.log("Age :", ag);


//7.18 
const tab1 = [1, 2, 3];
const tab2 = [4, 5, 6];
const fusionTableaux = [...tab1, ...tab2];
console.log("Fusion tableaux :", fusionTableaux);


//7.19 
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const fusionObjets = { ...obj1, ...obj2 };
console.log("Fusion objets :", fusionObjets);

//7.20
function somme(...nombres) {
    return nombres.reduce((acc, val) => acc + val, 0);
}
console.log("Somme :", somme(1, 2, 3, 4)); 
console.log("Somme :", somme(5, 10, 15, 20, 25)); 

const racine1 = Math.sqrt(144);
const racine2 = Math.sqrt(2);

console.log("Racine carrée de 144 :", racine1); 
console.log("Racine carrée de 2 :", racine2);   


// 7.22 
const nombre4 = 3.14159265;
console.log("Avec 2 décimales :", nombre4.toFixed(2)); 
console.log("Avec 4 décimales :", nombre4.toFixed(4)); 

// 7.23 
const produits = [
    { nom: "Ordinateur", prix: 350000 },
    { nom: "Téléphone", prix: 150000 },
    { nom: "Casque", prix: 25000 }
];
// Avec forEach
produits.forEach(produit => {
    console.log("Produit :", produit.nom);
});
// OU avec map
const nomsProduits = produits.map(produit => produit.nom);
console.log("Liste des noms :", nomsProduits);


// 7.24 
const etudiants = [
    {
        nom: "Alice",
        notes: [15, 14, 13]
    },
    {
        nom: "Bob",
        notes: [10, 11, 9]
    },
    {
        nom: "Charlie",
        notes: [18, 17, 16]
    },
    {
        nom: "David",
        notes: [12, 13, 14]
    }
];
