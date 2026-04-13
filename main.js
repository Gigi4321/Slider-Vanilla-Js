let allImages =Array.from(document.querySelectorAll('.allImages'))
let imgModal=document.querySelector('.img-modal')
let modal=document.querySelector('.modal-holder')
let closeBtn =document.querySelector('.close-btn')
let prevBtn =document.querySelector('.prev-btn')
let nextBtn =document.querySelector('.next-btn')
let currentIndex=0;
// all iamges => (the 6 images in slider)
//iamge ==> every image
//e ===> image that i clicked on
allImages.forEach(image => {
  image.addEventListener('click',e=>{
    modal.classList.replace('hidden','flex')
    imgModal.setAttribute('src',image.getAttribute('src'))
    currentIndex=allImages.indexOf(image)
    console.log(currentIndex)
  })
});

nextBtn.addEventListener('click',()=>{
  next();
  imgModal.setAttribute('src',allImages[currentIndex].getAttribute('src'))
})
prevBtn.addEventListener('click',()=>{
  prev();
  imgModal.setAttribute('src',allImages[currentIndex].getAttribute('src'))
})

function next(){
  currentIndex++;
  if(currentIndex===allImages.length) currentIndex=0;
}
function prev(){
  currentIndex--;
  if(currentIndex<0) currentIndex=allImages.length-1;
}

closeBtn.addEventListener('click',()=>{
      modal.classList.replace('flex','hidden')

})