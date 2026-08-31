 const simbolos = [
    "img/maça.png",
    "img/diamante.png",
    "img/estrela.png",
    "img/trofeu.png"
 ];
 const containerSlot1= document.getElementById('slot1');
 const containerSlot2= document.getElementById('slot2');
 const conteinerSlot3= document.getElementById('slot3');
 const botaoGirar = document.getElementById('btnJogar');
 const elementoMensagem = document.getElementById
 ('mensagem');

 botaoGirar.addEventListener('click', function() {
    const indice1 = Math.floor(Math.ramdom() * simbolos.length);
    const indice2 = Math.floor(Math.ramdom() * simbolos.length);
    const indice3 = Math.floor(Math.ramdom() * simbolos.length);

    const escolha1 = simbolos[indice1];
    const escolha2 = simbolos[indice2];
    const escolha3 = simbolos[indice3];

    containerSlot1.querySelector('img').src = escolha1;
    containerSlot2.querySelector('img').src = escolha2;
    containerSlot3.querySelector('img').src = escolha3;

    elementoMensagem

 })