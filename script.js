document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile navigation menu toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });
    }

    // 2. Service category filter on services.html
    const filterBar = document.getElementById("filterBar");
    const serviceCards = document.querySelectorAll(".service-card");

    if (filterBar && serviceCards.length > 0) {
        const filterButtons = filterBar.querySelectorAll(".filter-btn");

        filterBar.addEventListener("click", function (e) {
            const clickedBtn = e.target.closest(".filter-btn");
            if (!clickedBtn) {
                return;
            }

            const chosenCategory = clickedBtn.getAttribute("data-category");

            for (let i = 0; i < filterButtons.length; i++) {
                filterButtons[i].classList.remove("active");
            }
            clickedBtn.classList.add("active");

            for (let j = 0; j < serviceCards.length; j++) {
                const cardCategory = serviceCards[j].getAttribute("data-category");
                if (chosenCategory === "all" || cardCategory === chosenCategory) {
                    serviceCards[j].classList.remove("hidden-card");
                } else {
                    serviceCards[j].classList.add("hidden-card");
                }
            }
        });
    }

    // 3. Office gallery slider and lightbox on about.html
    const slides = [
        {
            src: "./images/Office1.jpg",
            alt: "Workstation and consultation desk at Eliza Tax And Accounting Services office",
            caption: "Workstation and consultation desk at Eliza Tax And Accounting Services office"
        },
        {
            src: "./images/Office2.png",
            alt: "Staff member working at desk inside Kazhakuttom office",
            caption: "Staff member working at desk inside Kazhakuttom office"
        },
        {
            src: "./images/Office3.jpg",
            alt: "Glass partition interior and seating area in the office",
            caption: "Glass partition interior and seating area in the office"
        },
        {
            src: "./images/Office4.png",
            alt: "Front desk and laptop setup inside the office",
            caption: "Front desk and laptop setup inside the office"
        },
        {
            src: "./images/Team.jpg",
            alt: "Team members gathered together outdoors",
            caption: "Team members gathered together outdoors"
        }
    ];

    let currentSlideIndex = 0;
    const sliderImage = document.getElementById("sliderImage");
    const sliderCaption = document.getElementById("sliderCaption");
    const slideCounter = document.getElementById("slideCounter");
    const prevSlideBtn = document.getElementById("prevSlideBtn");
    const nextSlideBtn = document.getElementById("nextSlideBtn");

    function updateSlideDisplay() {
        if (!sliderImage || !sliderCaption || !slideCounter) {
            return;
        }
        const safeIndex = ((currentSlideIndex % slides.length) + slides.length) % slides.length;
        currentSlideIndex = safeIndex;
        const activeSlide = slides[currentSlideIndex];

        sliderImage.setAttribute("src", activeSlide.src);
        sliderImage.setAttribute("alt", activeSlide.alt);
        sliderCaption.textContent = activeSlide.caption;
        slideCounter.textContent = "Photo " + (currentSlideIndex + 1) + " of " + slides.length;
    }

    if (prevSlideBtn) {
        prevSlideBtn.addEventListener("click", function () {
            currentSlideIndex = currentSlideIndex - 1;
            updateSlideDisplay();
        });
    }

    if (nextSlideBtn) {
        nextSlideBtn.addEventListener("click", function () {
            currentSlideIndex = currentSlideIndex + 1;
            updateSlideDisplay();
        });
    }

    const galleryGrid = document.getElementById("galleryGrid");
    const lightboxPanel = document.getElementById("lightboxPanel");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeLightboxBtn = document.getElementById("closeLightboxBtn");

    if (galleryGrid && lightboxPanel && lightboxImg && lightboxCaption) {
        galleryGrid.addEventListener("click", function (e) {
            const thumbBtn = e.target.closest(".gallery-thumb");
            if (!thumbBtn) {
                return;
            }
            const rawIndex = parseInt(thumbBtn.getAttribute("data-index"), 10);
            if (!isNaN(rawIndex) && slides[rawIndex]) {
                currentSlideIndex = rawIndex;
                updateSlideDisplay();
                lightboxImg.setAttribute("src", slides[rawIndex].src);
                lightboxImg.setAttribute("alt", slides[rawIndex].alt);
                lightboxCaption.textContent = slides[rawIndex].caption;
                lightboxPanel.classList.remove("hidden-box");
            }
        });
    }

    if (closeLightboxBtn && lightboxPanel) {
        closeLightboxBtn.addEventListener("click", function () {
            lightboxPanel.classList.add("hidden-box");
        });
    }

    // 4. Contact form check and status message on contact.html
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const clearFormBtn = document.getElementById("clearFormBtn");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", function (e) {
            const nameInput = document.getElementById("clientName");
            const emailInput = document.getElementById("clientEmail");
            const phoneInput = document.getElementById("clientPhone");
            const topicInput = document.getElementById("serviceTopic");
            const detailsInput = document.getElementById("inquiryDetails");
            const confirmBox = document.getElementById("callbackConfirm");

            const cleanName = nameInput ? nameInput.value.trim() : "";
            const cleanEmail = emailInput ? emailInput.value.trim() : "";
            const cleanPhone = phoneInput ? phoneInput.value.trim() : "";
            const cleanTopic = topicInput ? topicInput.value.trim() : "";
            const cleanDetails = detailsInput ? detailsInput.value.trim() : "";
            const isChecked = confirmBox ? confirmBox.checked : false;

            if (cleanName.length < 2 || cleanEmail.indexOf("@") === -1 || cleanPhone.length < 7 || cleanTopic.length < 2 || cleanDetails.length < 5 || !isChecked) {
                formStatus.textContent = "Please fill in all required fields with valid details and check the confirmation box.";
                return;
            }

            formStatus.textContent = "Details checked for " + cleanName + ". Your email client or form endpoint is opening with your inquiry.";
        });
    }

    if (clearFormBtn && contactForm && formStatus) {
        clearFormBtn.addEventListener("click", function () {
            const inputs = contactForm.querySelectorAll("input");
            for (let i = 0; i < inputs.length; i++) {
                if (inputs[i].type === "checkbox") {
                    inputs[i].checked = false;
                } else {
                    inputs[i].value = "";
                }
            }
            formStatus.textContent = "Form fields cleared.";
        });
    }
});