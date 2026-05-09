function changeVideo(url){

  document.getElementById('player').innerHTML =
  `<iframe class='video-frame'
    src='${url}'
    allowfullscreen>
   </iframe>`;

}

document.getElementById('contact')
.addEventListener('submit', e => {

  e.preventDefault();

  alert('Mensaje enviado');

  e.target.reset();

});