

/* ==================================
   BABA PRINTERS
   ROYAL RED AND GOLD WEBSITE
   COMPLETE JAVASCRIPT
================================== */


/* LANGUAGE SWITCHING */

let currentLanguage = "en";

const languageBtn = document.getElementById("languageBtn");

function switchLanguage() {

    currentLanguage = currentLanguage === "en" ? "ta" : "en";

    document.documentElement.lang = currentLanguage;

    languageBtn.textContent =
        currentLanguage === "en" ? "தமிழ்" : "English";

    document.querySelectorAll("[data-en][data-ta]").forEach(element => {

        element.textContent = element.getAttribute(
            currentLanguage === "en" ? "data-en" : "data-ta"
        );

    });

    renderServices();
    renderReviews();

    if (designModal.classList.contains("active") &&
        selectedService !== null) {

        openService(selectedService);
    }
}

languageBtn.addEventListener("click", switchLanguage);


/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
    });
});


/* PRINTING SERVICES */

const services = [

    {
        icon: "💌",
        en: "Wedding and Function Invitations",
        ta: "திருமண மற்றும் விழா அழைப்பிதழ்கள்",
        descEn: "Beautiful invitations for weddings and special occasions.",
        descTa: "திருமணங்கள் மற்றும் சிறப்பு நிகழ்வுகளுக்கான அழகான அழைப்பிதழ்கள்.",

        samples: [
            {
                en: "Royal Wedding",
                ta: "ராயல் திருமண வடிவமைப்பு",
                textEn: "Elegant gold and red wedding invitation concept.",
                textTa: "தங்கம் மற்றும் சிவப்பு நிறத்திலான அழகான திருமண அழைப்பிதழ்.",
                style: "sample-1"
            },
            {
                en: "Traditional Wedding",
                ta: "பாரம்பரிய திருமண வடிவமைப்பு",
                textEn: "A traditional invitation with beautiful festive colours.",
                textTa: "அழகான விழாக்கால வண்ணங்களுடன் பாரம்பரிய அழைப்பிதழ்.",
                style: "sample-2"
            },
            {
                en: "Modern Invitation",
                ta: "நவீன அழைப்பிதழ்",
                textEn: "A stylish and contemporary invitation concept.",
                textTa: "நவீனமான மற்றும் நேர்த்தியான அழைப்பிதழ் வடிவமைப்பு.",
                style: "sample-3"
            }
        ]
    },

    {
        icon: "📅",
        en: "Calendars",
        ta: "நாட்காட்டிகள்",
        descEn: "Attractive calendar printing for homes, offices and businesses.",
        descTa: "வீடுகள், அலுவலகங்கள் மற்றும் நிறுவனங்களுக்கான அழகான நாட்காட்டிகள்.",

        samples: [
            {
                en: "Wall Calendar",
                ta: "சுவர் நாட்காட்டி",
                textEn: "A beautiful wall calendar design concept.",
                textTa: "அழகான சுவர் நாட்காட்டி வடிவமைப்பு.",
                style: "sample-1"
            },
            {
                en: "Table Calendar",
                ta: "மேசை நாட்காட்டி",
                textEn: "A compact table calendar design concept.",
                textTa: "சிறிய மற்றும் அழகான மேசை நாட்காட்டி வடிவமைப்பு.",
                style: "sample-4"
            },
            {
                en: "Premium Calendar",
                ta: "பிரீமியம் நாட்காட்டி",
                textEn: "An elegant premium calendar concept.",
                textTa: "நேர்த்தியான பிரீமியம் நாட்காட்டி வடிவமைப்பு.",
                style: "sample-2"
            }
        ]
    },

    {
        icon: "🎁",
        en: "Wedding Bags / Return Gift Bags",
        ta: "திருமணப் பைகள் / திரும்பப் பரிசுப் பைகள்",
        descEn: "Beautifully designed bags for wedding gifts and return gifts.",
        descTa: "திருமணப் பரிசுகள் மற்றும் திரும்பப் பரிசுகளுக்கான அழகான பைகள்.",

        samples: [
            {
                en: "Royal Wedding Bag",
                ta: "ராயல் திருமணப் பை",
                textEn: "A luxurious red and gold wedding bag concept.",
                textTa: "ஆடம்பரமான சிவப்பு மற்றும் தங்க நிற திருமணப் பை.",
                style: "sample-1"
            },
            {
                en: "Traditional Gift Bag",
                ta: "பாரம்பரியப் பரிசுப் பை",
                textEn: "A traditional gift bag design concept.",
                textTa: "பாரம்பரிய பரிசுப் பை வடிவமைப்பு.",
                style: "sample-2"
            },
            {
                en: "Premium Return Gift Bag",
                ta: "பிரீமியம் திரும்பப் பரிசுப் பை",
                textEn: "An elegant premium return gift bag concept.",
                textTa: "நேர்த்தியான பிரீமியம் திரும்பப் பரிசுப் பை.",
                style: "sample-4"
            }
        ]
    },

    {
        icon: "💼",
        en: "Visiting Cards",
        ta: "விசிட்டிங் கார்டுகள்",
        descEn: "Professional visiting cards for individuals and businesses.",
        descTa: "தனிநபர்கள் மற்றும் நிறுவனங்களுக்கான தொழில்முறை அட்டைகள்.",

        samples: [
            {
                en: "Corporate Style",
                ta: "கார்ப்பரேட் வடிவமைப்பு",
                textEn: "A professional business card concept.",
                textTa: "தொழில்முறை வணிக அட்டை வடிவமைப்பு.",
                style: "sample-1"
            },
            {
                en: "Minimal Style",
                ta: "எளிய வடிவமைப்பு",
                textEn: "A clean and simple visiting card concept.",
                textTa: "எளிமையான மற்றும் நேர்த்தியான விசிட்டிங் கார்டு.",
                style: "sample-4"
            },
            {
                en: "Creative Style",
                ta: "படைப்பாற்றல் மிக்க வடிவமைப்பு",
                textEn: "A creative and attractive business card concept.",
                textTa: "படைப்பாற்றல் மிக்க கவர்ச்சியான வணிக அட்டை.",
                style: "sample-3"
            }
        ]
    },

    {
        icon: "📄",
        en: "Notices and Pamphlets",
        ta: "அறிவிப்புகள் மற்றும் துண்டுப் பிரசுரங்கள்",
        descEn: "Attractive notices and promotional printing.",
        descTa: "கவர்ச்சிகரமான அறிவிப்புகள் மற்றும் விளம்பர அச்சிடுதல்.",

        samples: [
            {
                en: "Event Notice",
                ta: "நிகழ்ச்சி அறிவிப்பு",
                textEn: "An attractive event announcement concept.",
                textTa: "கவர்ச்சிகரமான நிகழ்ச்சி அறிவிப்பு வடிவமைப்பு.",
                style: "sample-5"
            },
            {
                en: "Promotional Pamphlet",
                ta: "விளம்பர துண்டுப் பிரசுரம்",
                textEn: "A colourful promotional design concept.",
                textTa: "வண்ணமயமான விளம்பர வடிவமைப்பு.",
                style: "sample-3"
            }
        ]
    },

    {
        icon: "🎨",
        en: "Flex Banners",
        ta: "பிளக்ஸ் பேனர்கள்",
        descEn: "Bold and attractive banners for events and businesses.",
        descTa: "நிகழ்ச்சிகள் மற்றும் வணிகங்களுக்கான கவர்ச்சிகரமான பேனர்கள்.",

        samples: [
            {
                en: "Grand Event Banner",
                ta: "பிரம்மாண்ட நிகழ்ச்சி பேனர்",
                textEn: "A bold design for events and celebrations.",
                textTa: "நிகழ்ச்சிகள் மற்றும் கொண்டாட்டங்களுக்கான பேனர் வடிவமைப்பு.",
                style: "sample-1"
            },
            {
                en: "Business Banner",
                ta: "வணிக பேனர்",
                textEn: "A professional promotional banner concept.",
                textTa: "தொழில்முறை விளம்பர பேனர் வடிவமைப்பு.",
                style: "sample-5"
            }
        ]
    },

    {
        icon: "🖨️",
        en: "All Types of Printing Works",
        ta: "அனைத்து வகையான அச்சிடும் பணிகள்",
        descEn: "Printing solutions for different personal and business needs.",
        descTa: "தனிப்பட்ட மற்றும் வணிகத் தேவைகளுக்கான அனைத்து வகையான அச்சிடும் சேவைகள்.",

        samples: [
            {
                en: "Premium Printing",
                ta: "பிரீமியம் அச்சிடுதல்",
                textEn: "A premium printing design concept.",
                textTa: "பிரீமியம் அச்சிடும் வடிவமைப்பு.",
                style: "sample-4"
            },
            {
                en: "Creative Printing",
                ta: "படைப்பாற்றல் மிக்க அச்சிடுதல்",
                textEn: "A colourful creative printing concept.",
                textTa: "வண்ணமயமான படைப்பாற்றல் மிக்க அச்சிடும் வடிவமைப்பு.",
                style: "sample-3"
            }
        ]
    }

];


/* DISPLAY SERVICE CARDS */

const servicesGrid = document.getElementById("servicesGrid");

function renderServices() {

    servicesGrid.innerHTML = "";

    services.forEach((service, index) => {

        const title = currentLanguage === "en"
            ? service.en : service.ta;

        const description = currentLanguage === "en"
            ? service.descEn : service.descTa;

        /* UPDATED BUTTON TEXT */

        const buttonText = currentLanguage === "en"
            ? "View Design Types →"
            : "வடிவமைப்பு வகைகளைப் பார்க்க →";

        const card = document.createElement("div");

        card.className = "service-card";

        const icon = document.createElement("div");
        icon.className = "service-icon";
        icon.textContent = service.icon;

        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = description;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = buttonText;

        card.append(icon, heading, paragraph, button);

        card.addEventListener("click", () => {
            openService(index);
        });

        servicesGrid.appendChild(card);

    });

}


/* SERVICE DESIGN POPUP */

const designModal = document.getElementById("designModal");

const modalTitle = document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const designExamples =
    document.getElementById("designExamples");

const closeModal =
    document.getElementById("closeModal");

let selectedService = null;


function openService(index) {

    selectedService = index;

    const service = services[index];

    modalTitle.textContent = currentLanguage === "en"
        ? service.en : service.ta;

    modalDescription.textContent = currentLanguage === "en"
        ? "Explore these design types. Final designs can be customised according to your requirements."
        : "இந்த வடிவமைப்பு வகைகளைப் பாருங்கள். உங்கள் தேவைகளுக்கு ஏற்ப இறுதி வடிவமைப்புகளை மாற்றியமைக்கலாம்.";

    designExamples.innerHTML = "";

    service.samples.forEach(sample => {

        const title = currentLanguage === "en"
            ? sample.en : sample.ta;

        const description = currentLanguage === "en"
            ? sample.textEn : sample.textTa;

        const sampleCard = document.createElement("div");

        sampleCard.className =
            "design-sample " + sample.style;

        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = description;

        const footer = document.createElement("small");
        footer.textContent = "BABA PRINTERS";

        sampleCard.append(heading, paragraph, footer);

        designExamples.appendChild(sampleCard);

    });

    designModal.classList.add("active");

    designModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


/* CLOSE POPUP */

function closeDesignModal() {

    designModal.classList.remove("active");

    designModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    selectedService = null;

}

closeModal.addEventListener("click", closeDesignModal);

designModal.addEventListener("click", event => {

    if (event.target === designModal) {
        closeDesignModal();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        designModal.classList.contains("active")) {

        closeDesignModal();

    }

});


/* CUSTOMER REVIEWS */

const reviewForm = document.getElementById("reviewForm");

const reviewsList = document.getElementById("reviewsList");

const STORAGE_KEY = "babaPrintersRoyalReviews";

let reviews = [];

try {

    const savedReviews = localStorage.getItem(STORAGE_KEY);

    reviews = savedReviews ? JSON.parse(savedReviews) : [];

    if (!Array.isArray(reviews)) {
        reviews = [];
    }

} catch (error) {

    reviews = [];

}


/* DISPLAY REVIEWS */

function renderReviews() {

    reviewsList.innerHTML = "";

    if (reviews.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-reviews";

        emptyMessage.textContent = currentLanguage === "en"
            ? "No reviews yet. Be the first to share your experience!"
            : "இதுவரை விமர்சனங்கள் இல்லை. முதலில் உங்கள் அனுபவத்தைப் பகிருங்கள்!";

        reviewsList.appendChild(emptyMessage);

        return;

    }

    reviews.forEach(review => {

        const item = document.createElement("div");

        item.className = "review-item";

        const name = document.createElement("h4");
        name.textContent = review.name;

        const stars = document.createElement("div");

        stars.className = "review-stars";

        stars.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const message = document.createElement("p");
        message.textContent = review.message;

        const date = document.createElement("div");
        date.className = "review-date";
        date.textContent = review.date;

        item.append(name, stars, message, date);

        reviewsList.appendChild(item);

    });

}


/* SUBMIT REVIEWS */

reviewForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("reviewName")
        .value.trim();

    const rating = Number(
        document.getElementById("reviewRating").value
    );

    const message = document.getElementById("reviewMessage")
        .value.trim();

    if (!name || !message || rating < 1 || rating > 5) {

        alert(currentLanguage === "en"
            ? "Please complete all review fields."
            : "தயவுசெய்து அனைத்து விவரங்களையும் நிரப்பவும்.");

        return;

    }

    if (name.length > 50 || message.length > 500) {
        return;
    }

    const newReview = {

        name: name,

        rating: rating,

        message: message,

        date: new Date().toLocaleDateString(
            currentLanguage === "en" ? "en-IN" : "ta-IN"
        )

    };

    reviews.unshift(newReview);

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(reviews)
        );

    } catch (error) {

        reviews.shift();

        alert(currentLanguage === "en"
            ? "Unable to save your review in this browser."
            : "உங்கள் விமர்சனத்தைச் சேமிக்க முடியவில்லை.");

        return;

    }

    renderReviews();

    reviewForm.reset();

    alert(currentLanguage === "en"
        ? "Thank you! Your review has been saved."
        : "நன்றி! உங்கள் விமர்சனம் சேமிக்கப்பட்டுள்ளது.");

});


/* INITIAL PAGE LOAD */

renderServices();

renderReviews();
