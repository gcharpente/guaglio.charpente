// Photos des chantiers, dans l’ordre des travaux.
const ossaturePhotos = [
{file:23,caption:'La dalle — le chantier commence'},
{file:1,caption:'À l’atelier — préparation de la charpente'},
{file:22,caption:'Le façonnage des assemblages'},
{file:20,caption:'Ajustement des pièces de bois'},
{file:2,caption:'Levage des panneaux sur la dalle'},
{file:21,caption:'Les premiers murs prennent place'},
{file:3,caption:'L’ossature se dessine'},
{file:19,caption:'Mise en place d’une ferme traditionnelle'},
{file:4,caption:'La charpente apparente à l’intérieur'},
{file:17,caption:'Le dessin des fermes sous le toit'},
{file:7,caption:'L’espace intérieur se précise'},
{file:29,caption:'Lumière et charpente à l’intérieur'},
{file:5,caption:'Pose de la couverture en tuiles'},
{file:8,caption:'Bas de pente avec des tuiles bâties à l’ancienne'},
{file:6,caption:'La toiture couvre la maison'},
{file:9,caption:'Préparation du porche couvert'},
{file:11,caption:'Le porche et sa charpente'},
{file:10,caption:'La terrasse vue par dessous'},
{file:28,caption:'Le bardage habille les façades'},
{file:14,caption:'Le bardage en bois terminé'},
{file:24,caption:'La façade et le grand porche'},
{file:25,caption:'La maison achevée — vue de trois-quarts'},
{file:26,caption:'La maison achevée — côté jardin'},
{file:27,caption:'La maison achevée — façade arrière'},
{file:15,caption:'Le chantier terminé'}
];
const renovationPhotos = [
{file:'toiture-avant-01.jpeg',caption:'Avant — état de la toiture'},
{file:'toiture-avant-02.jpeg',caption:'Après — remaniement de la toiture'},
{file:'renovation-04.jpeg',caption:'Vue d’ensemble de la bâtisse rénovée'},
{file:'renovation-03.jpeg',caption:'Détail du porche et de la charpente'}
];
const terrassePhotos = [
{file:'terrasse-01.jpeg',caption:'Vue d’ensemble de la terrasse en bois'},
{file:'terrasse-02.jpeg',caption:'Détail des marches et du garde-corps en bois'},
{file:'terrasse-03.jpeg',caption:'La terrasse achevée, vue depuis le jardin'}
];
const auventPhotos = [
{file:'20261203_112030.jpg',caption:'État initial de la façade en pierre'},
{file:'20261204_102217.jpg',caption:'Installation des échafaudages'},
{file:'20261208_142400.jpg',caption:'Mise en place des poteaux et des poutres'},
{file:'20261209_121835.jpg',caption:'Détail d’un assemblage de charpente'},
{file:'20261209_162011.jpg',caption:'La charpente prend place sur la façade'},
{file:'IMG-20261221-WA0000.jpg',caption:'Auvent en bois terminé — vue de trois quarts'},
{file:'IMG-20261221-WA0001.jpg',caption:'Auvent couvert de tuiles — vue de façade'}
];
const extensionPhotos = [{"file":"20261030_102248.jpg","caption":"Avant — façade en pierre et terrasse existante"},{"file":"20261030_102238.jpg","caption":"Avant — vue de face"},{"file":"image-1792591770536.jpg","caption":"Croquis et relevés du projet"},{"file":"20261028_170811.jpg","caption":"Préparation des assemblages à l’atelier"},{"file":"20261103_113826.jpg","caption":"Installation des échafaudages"},{"file":"20261106_122954.jpg","caption":"Levage des premiers poteaux et poutres"},{"file":"20261109_130205.jpg","caption":"La charpente prend forme"},{"file":"20261109_145122.jpg","caption":"Mise en place des éléments de toiture"},{"file":"20261109_151612.jpg","caption":"Pose des chevrons"},{"file":"20261110_153625.jpg","caption":"Le voligeage vu de dessous"},{"file":"20261110_162214.jpg","caption":"Lattes et préparation de la couverture"},{"file":"image-1795006888288.jpg","caption":"La couverture se termine"},{"file":"20261118_171037.jpg","caption":"Préparation des finitions"},{"file":"20261119_163656.jpg","caption":"Membrane et contre-lattage"},{"file":"20261125_164123.jpg","caption":"Pose des finitions en bois"},{"file":"20261125_164148.jpg","caption":"La structure achevée vue de dessous"},{"file":"20261127_125026.jpg","caption":"Après — extension en bois terminée"}];
let current=0, photos=ossaturePhotos, lastTrigger=null;
const box=document.querySelector('#lightbox'), large=document.querySelector('#large'), counter=document.querySelector('#counter'), caption=document.querySelector('#caption'), closeButton=document.querySelector('.close');
function show(index){current=(index+photos.length)%photos.length; const photo=photos[current]; large.src=typeof photo.file==='number'?'chantier-'+String(photo.file).padStart(2,'0')+'.jpg':photo.file; large.alt=photo.caption; caption.textContent=photo.caption; counter.textContent=String(current+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0');}
function openGallery(trigger,items){lastTrigger=trigger;photos=items;show(0);box.classList.add('open');box.setAttribute('aria-hidden','false');closeButton.focus();}
document.querySelector('#open-gallery').addEventListener('click',e=>openGallery(e.currentTarget,ossaturePhotos));
document.querySelector('#open-renovation').addEventListener('click',e=>openGallery(e.currentTarget,renovationPhotos));
document.querySelector('#open-terrasse').addEventListener('click',e=>openGallery(e.currentTarget,terrassePhotos));
document.querySelector('#open-auvent')?.addEventListener('click',e=>openGallery(e.currentTarget,auventPhotos));
document.querySelector('#open-extension')?.addEventListener('click',e=>openGallery(e.currentTarget,extensionPhotos));
function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true');if(lastTrigger)lastTrigger.focus();}
closeButton.addEventListener('click',close);
document.querySelector('.prev').addEventListener('click',()=>show(current-1));
document.querySelector('.next').addEventListener('click',()=>show(current+1));
box.addEventListener('click',e=>{if(e.target===box)close();});
document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1);});
document.querySelector('#year').textContent=new Date().getFullYear();
