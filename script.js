document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile navigation menu toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });
    }

    // 2. Client profile guidance switcher on index.html
    const profileBar = document.getElementById("profileBar");
    const profileHeading = document.getElementById("profileHeading");
    const profileSummary = document.getElementById("profileSummary");
    const profileNotice = document.getElementById("profileNotice");

    const profileData = {
        salaried: {
            heading: "Salaried Individuals & Technopark Professionals",
            summary: "Focused support for Income Tax Return (ITR) Filing and Tax Management & Advisory in Kazhakuttom."
        },
        business: {
            heading: "Local Business Owners & Shops",
            summary: "Support for Accounting & Bookkeeping, GST Registration & Return Filing, Audit Services, and PF, ESI & Payroll Processing."
        },
        startups: {
            heading: "Startups & Entrepreneurs",
            summary: "Guidance for Company Registration & Incorporation, IEC Registration, Trademark Registration, and ongoing compliance."
        }
    };

    if (profileBar && profileHeading && profileSummary) {
        const profileButtons = profileBar.querySelectorAll(".filter-btn");

        profileBar.addEventListener("click", function (e) {
            const clickedProfileBtn = e.target.closest(".filter-btn");
            if (!clickedProfileBtn) {
                return;
            }

            const chosenProfile = clickedProfileBtn.getAttribute("data-profile");
            if (!profileData[chosenProfile]) {
                return;
            }

            for (const btn of profileButtons) {
                btn.classList.remove("active");
            }
            clickedProfileBtn.classList.add("active");

            profileHeading.textContent = profileData[chosenProfile].heading;
            profileSummary.textContent = profileData[chosenProfile].summary;

            if (profileNotice) {
                profileNotice.textContent = "Updated view for " + profileData[chosenProfile].heading;
                setTimeout(function () {
                    profileNotice.textContent = "";
                }, 2500);
            }
        });
    }

    // 3. Auto-cycling Google reviews on index.html (name, rating, review text only)
    const clientReviews = [
        {
            name: "Saranjith VK",
            rating: "5-Star Review (5/5)",
            text: "Reasonable price | Excellent and High Speed Service for ITR Filing . Thank you Binu Sir for your Excellent Service"
        },
        {
            name: "Kishen Mathew",
            rating: "5-Star Review (5/5)",
            text: "Great price | Excellent support in filing my ITR, quick response's, thabks tonMr.Binu Thomas and Team Eliza. Highly Recommended ❤️"
        },
        {
            name: "gowri lakshmi",
            rating: "5-Star Review (5/5)",
            text: "Reasonable price | A reliable space for Tax and Accounting services. Their team makes the entire process hastle- free. Very professional services. | Services: Income tax filing"
        },
        {
            name: "thushara villa",
            rating: "5-Star Review (5/5)",
            text: "I had a great experience. Excellent service. Highly recommended."
        },
        {
            name: "Pratibha P",
            rating: "5-Star Review (5/5)",
            text: "Great price | I consulted Binu for filing returns and honestly it was a hassle free quick process"
        },
        {
            name: "Jessin S",
            rating: "5-Star Review (5/5)",
            text: "I had a great experience with their support for submitting the India tax form process. Their assistance was timely and the tutorial they provided made everything very easy to follow. Everything was completed smoothly and on time. Really great their professionalism and support!"
        },
        {
            name: "Aleena Antony",
            rating: "5-Star Review (5/5)",
            text: "Very good service. My ITR was filed quickly and smoothly. Professional team and hassle-free experience. Would definitely recommend"
        },
        {
            name: "Dhanya Ajith",
            rating: "5-Star Review (5/5)",
            text: "Great job Mr.Binu, on completing the tax filing accurately and ahead of the deadline! Your attention to detail and organization helped ensure everything was submitted smoothly, which really minimizes any risk of issues with the authorities. Thank you for your diligence and professionalism throughout the process."
        },
        {
            name: "Basil J",
            rating: "5-Star Review (5/5)",
            text: "Binu from Eliza Tax and Accounting Solutions did an amazing job with my ITR filing! Super efficient, professional, and hassle-free experience. Highly recommend their services! 😊👍"
        },
        {
            name: "Aadi MenN",
            rating: "5-Star Review (5/5)",
            text: "Amazing experience, highlight is ease of doing filing with Mr. Binu sir ! Best person to contact for income tax filing or related affairs👍"
        },
        {
            name: "Prakash R Krishnan",
            rating: "5-Star Review (5/5)",
            text: "Binu Thomas from Eliza Tax and Accounting Solutions provided excellent support in filing my last ITR. He was very knowledgeable, patient, and helped me clear all my financial doubts with ease. I truly appreciate his professionalism and the smooth experience. Highly recommended!"
        },
        {
            name: "AKHIL RS",
            rating: "5-Star Review (5/5)",
            text: "I am delighted with the fantastic and hassle-free service provided by Team Eliza. I never had to visit their office to file my ITR. All the communication was done over the phone, and they handled everything smoothly. Binu did an excellent job. I highly recommend Eliza for anyone seeking reliable and expert tax and accounting services. Thank you, Binu."
        },
        {
            name: "RAKESH R S",
            rating: "5-Star Review (5/5)",
            text: "I recently used their service for my ITR and I am very satisfied. It was seamless and efficient, with clear communication at every step. I highly recommend 👍.. Thank you Binu Thomas for the swift and quality service. Appreciated"
        },
        {
            name: "Robin Raja Sekaran",
            rating: "5-Star Review (5/5)",
            text: "I found Eliza through Google reviews. Since I'm located in Kazhakootam area, I called Binu and directly visited his office for tax assistance and I must say that all my concerns are smoothly handled. Binu is very knowledgeable, trustworthy, calm and listens to user concerns before offering a solution. He's always accessible via phone, so its not necessary to visit the office. Even if you're located close to his office, you can call and seek assistance. For tax related matters, Eliza is highly recommended."
        },
        {
            name: "Devikamoni Madhusoodan",
            rating: "5-Star Review (5/5)",
            text: "I have filed my income tax return for the financial year 2024-25 with the help of Eliza Tax and Accounting solution.I whole heartedly thank them for their help, Mr Binu was very patient in clearing my doubts, I thank him for his remarkable knowledge and professionalism"
        }
    ];

    let currentReviewIndex = 0;
    const reviewAuthor = document.getElementById("reviewAuthor");
    const reviewStars = document.getElementById("reviewStars");
    const reviewText = document.getElementById("reviewText");
    const reviewCounter = document.getElementById("reviewCounter");

    function showReviewAt(idx) {
        if (!reviewAuthor || !reviewStars || !reviewText || clientReviews.length === 0) {
            return;
        }
        const safeIdx = ((idx % clientReviews.length) + clientReviews.length) % clientReviews.length;
        currentReviewIndex = safeIdx;
        const item = clientReviews[currentReviewIndex];

        reviewAuthor.textContent = item.name;
        reviewStars.textContent = "★★★★★ " + item.rating;
        reviewText.textContent = item.text;
        if (reviewCounter) {
            reviewCounter.textContent = "Review " + (currentReviewIndex + 1) + " of " + clientReviews.length;
        }
    }

    if (reviewAuthor && reviewStars && reviewText) {
        showReviewAt(0);
        setInterval(function () {
            showReviewAt(currentReviewIndex + 1);
        }, 4500);
    }

    // 4. Latest tax updates highlight cycler on index.html
    const nextTipBtn = document.getElementById("nextTipBtn");
    const updateCards = document.querySelectorAll(".update-card");
    let activeUpdateIndex = 0;

    if (nextTipBtn && updateCards.length > 0) {
        nextTipBtn.addEventListener("click", function () {
            for (let i = 0; i < updateCards.length; i++) {
                updateCards[i].classList.remove("active-update");
            }
            activeUpdateIndex = (activeUpdateIndex + 1) % updateCards.length;
            updateCards[activeUpdateIndex].classList.add("active-update");
        });
    }

    // 5. Service category filter on services.html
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

    // 6. Office gallery slider and lightbox on about.html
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

    // 7. Contact form check and status message on contact.html
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const clearFormBtn = document.getElementById("clearFormBtn");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", function () {
            const nameInput = document.getElementById("clientName");
            const emailInput = document.getElementById("clientEmail");
            const phoneInput = document.getElementById("clientPhone");
            const topicInput = document.getElementById("serviceTopic");
            const confirmBox = document.getElementById("callbackConfirm");

            const cleanName = nameInput ? nameInput.value.trim() : "";
            const cleanEmail = emailInput ? emailInput.value.trim() : "";
            const cleanPhone = phoneInput ? phoneInput.value.trim() : "";
            const cleanTopic = topicInput ? topicInput.value.trim() : "";
            const isChecked = confirmBox ? confirmBox.checked : false;

            if (cleanName.length < 2 || cleanEmail.indexOf("@") === -1 || cleanPhone.length < 7 || cleanTopic.length < 2 || !isChecked) {
                formStatus.textContent = "Please fill in all required fields with valid details and check the confirmation box.";
                return;
            }

            formStatus.textContent = "Submitting booking details for " + cleanName + "...";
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

    // 8. Career application live preview on careers.html
    const previewAppBtn = document.getElementById("previewAppBtn");
    const careerForm = document.getElementById("careerForm");
    const careerPreviewPanel = document.getElementById("careerPreviewPanel");
    const careerStatus = document.getElementById("careerStatus");

    if (previewAppBtn && careerForm && careerPreviewPanel) {
        previewAppBtn.addEventListener("click", function () {
            const appName = document.getElementById("applicantName");
            const appEmail = document.getElementById("applicantEmail");
            const appPhone = document.getElementById("applicantPhone");
            const appPosition = document.getElementById("positionApplying");
            const appMotivation = document.getElementById("whyJoinEliza");
            const startYear = document.getElementById("startYear");
            const startMonth = document.getElementById("startMonth");
            const startDay = document.getElementById("startDay");
            const appResume = document.getElementById("resumeUpload");
            const appConsent = document.getElementById("careerConsent");
            const expRadios = careerForm.querySelectorAll("input[name='entry.700987841']");
            const eduRadios = careerForm.querySelectorAll("input[name='entry.159263387']");

            let selectedExperience = "Fresher";
            for (const radio of expRadios) {
                if (radio.checked) {
                    selectedExperience = radio.value;
                }
            }

            let selectedEducation = "B.Com";
            for (const eduRadio of eduRadios) {
                if (eduRadio.checked) {
                    selectedEducation = eduRadio.value;
                }
            }

            let fileLabel = "None selected";
            if (appResume && appResume.files && appResume.files.length > 0) {
                fileLabel = appResume.files[0].name;
            }

            const dateText = (startYear ? startYear.value : "") + "-" + (startMonth ? startMonth.value : "") + "-" + (startDay ? startDay.value : "");

            const previewName = document.getElementById("previewName");
            const previewEmail = document.getElementById("previewEmail");
            const previewPhone = document.getElementById("previewPhone");
            const previewPosition = document.getElementById("previewPosition");
            const previewExperience = document.getElementById("previewExperience");
            const previewEducation = document.getElementById("previewEducation");
            const previewMotivation = document.getElementById("previewMotivation");
            const previewStartDate = document.getElementById("previewStartDate");
            const previewResume = document.getElementById("previewResume");
            const previewConsent = document.getElementById("previewConsent");

            if (previewName) {
                previewName.textContent = "Name: " + (appName ? appName.value.trim() : "");
            }
            if (previewEmail) {
                previewEmail.textContent = "Email: " + (appEmail ? appEmail.value.trim() : "");
            }
            if (previewPhone) {
                previewPhone.textContent = "Phone: " + (appPhone ? appPhone.value.trim() : "");
            }
            if (previewPosition) {
                previewPosition.textContent = "Position: " + (appPosition ? appPosition.value.trim() : "");
            }
            if (previewExperience) {
                previewExperience.textContent = "Experience: " + selectedExperience;
            }
            if (previewEducation) {
                previewEducation.textContent = "Qualification: " + selectedEducation;
            }
            if (previewMotivation) {
                previewMotivation.textContent = "Project / Motivation: " + (appMotivation ? appMotivation.value.trim() : "");
            }
            if (previewStartDate) {
                previewStartDate.textContent = "Earliest Start Date: " + dateText;
            }
            if (previewResume) {
                previewResume.textContent = "Resume File: " + fileLabel;
            }
            if (previewConsent) {
                previewConsent.textContent = "Consent Confirmed: " + (appConsent && appConsent.checked ? "Yes" : "No");
            }

            careerPreviewPanel.classList.remove("hidden-box");
            if (careerStatus) {
                careerStatus.textContent = "Application preview updated below.";
            }
        });
    }
});