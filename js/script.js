/* Gallery Image Modal */

const imageModal = document.getElementById("imageModal");

if(imageModal){
    imageModal.addEventListener("show.bs.modal", function(event){
        const button = event.relatedTarget;
        const image = button.querySelector("img");

        const modalImage = document.getElementById("modalImage");
        const modalTitle = document.getElementById("modalTitle");

        modalImage.src = image.src;
        modalImage.alt = image.alt;

        modalTitle.textContent = image.alt;
    });
}

/*Contact Form */
const contactForm = document.getElementById("contactForm");

if(contactForm){
    contactForm.addEventListener("submit", function(event){
        event.preventDefault();
        const formMessage = document.getElementById("formMessage");
        formMessage.classList.remove("d-none");
        contactForm.reset();
    });
}