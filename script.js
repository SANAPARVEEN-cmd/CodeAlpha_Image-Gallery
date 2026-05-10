const cards = document.querySelectorAll('.card');

const images = document.querySelectorAll('.card img');

const lightbox = document.getElementById('lightbox');

const lightboxImg = document.getElementById('lightbox-img');

const closeBtn = document.querySelector('.close');

const nextBtn = document.getElementById('next');

const prevBtn = document.getElementById('prev');

let currentIndex = 0;

let visibleCards = [...cards];

/* Open Lightbox */

images.forEach((img,index)=>{

  img.addEventListener('click',()=>{

    currentIndex = index;

    showImage();

    lightbox.style.display='flex';

  });

});

/* Show Image */

function showImage(){

  lightboxImg.src =
  visibleCards[currentIndex]
  .querySelector('img').src;

}

/* Close Lightbox */

closeBtn.onclick = ()=>{

  lightbox.style.display='none';

}

/* Next Image */

nextBtn.onclick = ()=>{

  currentIndex =
  (currentIndex + 1) % visibleCards.length;

  showImage();

}

/* Previous Image */

prevBtn.onclick = ()=>{

  currentIndex =
  (currentIndex - 1 + visibleCards.length)
  % visibleCards.length;

  showImage();

}

/* Filter Images */

function filterImages(category){

  visibleCards = [];

  cards.forEach(card=>{

    if(category === 'all'
    || card.classList.contains(category)){

      card.style.display='block';

      visibleCards.push(card);

    }

    else{

      card.style.display='none';

    }

  });

}