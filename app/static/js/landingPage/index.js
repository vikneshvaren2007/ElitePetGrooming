


// Services Flow

const step1 = document.getElementById("step-1");
const step2 = document.getElementById("step-2");

const footer1 = document.getElementById("footer-1");
const footer2 = document.getElementById("footer-2");

const sc2 = document.getElementById("sc-2");
const sp2 = document.getElementById("sp-2");

const offerCard =
    document.querySelector(".booking-offer-card")

const bookingModal = document.getElementById("bookingModal");

function goToStep1() {
    step1.style.display = "block";
    step2.style.display = "none";

    footer1.style.setProperty("display", "flex", "important");
    footer2.style.setProperty("display", "none", "important");

    sc2.style.borderColor = "rgba(255,255,255,0.1)";
    sc2.style.background = "#1a1a1a";
    sc2.style.color = "#666";
    sp2.querySelector("span").style.color = "#666";
    // SHOW OFFER CARD
    offerCard.style.display = "block"

    resetSeparateService();
    resetOtherBreed();
}

function resetOtherBreed() {
    separateBreedWrapper.style.display = "none";
    document.querySelector('[name="otherBreed"]').value = "";
}

function goToStep2() {
    step1.style.display = "none";
    step2.style.display = "block";

    footer1.style.setProperty("display", "none", "important");   // ❌ hide
    footer2.style.setProperty("display", "flex", "important");   // ✅ show

    sc2.style.borderColor = "#2563EB";
    sc2.style.background = "#2563EB";
    sc2.style.color = "#fff";
    sp2.querySelector("span").style.color = "#2563EB";
    // HIDE OFFER CARD
    offerCard.style.display = "none"
}

const serviceDropdown = document.querySelector('[name="service"]');
const separateServiceWrapper = document.getElementById("separateServiceWrapper");

function handleServiceChange() {
    const selectedValue = serviceDropdown.value;

    if (selectedValue === "Separate Service") {
        separateServiceWrapper.style.display = "block"; // show
    } else {
        separateServiceWrapper.style.display = "none"; // hide

        const sepSelect = document.querySelector('[name="separateService"]');
        if (sepSelect) {
            sepSelect.value = "";
        }
    }
}

// -------- BREED DROPDOWN --------
const breedDropdown = document.querySelector('[name="breed"]');
const separateBreedWrapper = document.getElementById("separateBreedWrapper");

function handleBreedChange() {
    if (breedDropdown.value === "Others") {
        separateBreedWrapper.style.display = "block";
    } else {
        separateBreedWrapper.style.display = "none";
        document.querySelector('[name="otherBreed"]').value = "";
    }
}

breedDropdown.addEventListener("change", handleBreedChange);

serviceDropdown.addEventListener("change", handleServiceChange);

// Live Validation
const phoneInput = document.querySelector('[name="contactNumber"]');
const phoneError = document.getElementById("phoneError");

phoneInput.addEventListener("input", function () {

    let value = this.value;

    // Allow only numbers
    value = value.replace(/[^0-9]/g, '');
    this.value = value;

    if (value.length === 0) {
        phoneError.textContent = "";
    }
    else if (value.length < 10) {
        phoneError.textContent = "Must be 10 digits";
    }
    else if (value.length > 10) {
        phoneError.textContent = "Only 10 digits allowed";
    }
    else {
        phoneError.textContent = "";
    }
});

const nameInput = document.querySelector('[name="customerName"]');
const nameError = document.getElementById("nameError");

nameInput.addEventListener("input", function () {

    let value = this.value;

    value = value.replace(/[^a-zA-Z\s]/g, '');
    this.value = value;

    const trimmed = value.trim();

    if (trimmed.length === 0) {
        nameError.textContent = "";
    }
    else if (trimmed.length < 3) {
        nameError.textContent = "Minimum 3 characters required";
    }
    else {
        nameError.textContent = "";
    }
});

function resetSeparateService() {
    separateServiceWrapper.style.display = "none";
    const sepSelect = document.querySelector('[name="separateService"]');
    if (sepSelect) {
        sepSelect.value = "";
    }
}


bookingModal.addEventListener("show.bs.modal", function () {
    goToStep1();
});

document.querySelector("#footer-1 button").addEventListener("click", function () {

    const nameInput = document.querySelector('[name="customerName"]');
    const phoneInput = document.querySelector('[name="contactNumber"]');

    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    let isValid = true;

    // -------- RESET ERRORS --------
    nameError.textContent = "";
    phoneError.textContent = "";

    // -------- NAME VALIDATION --------
    if (name === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    } else if (name.length < 3) {
        nameError.textContent = "Minimum 3 characters required";
        isValid = false;
    }

    // -------- PHONE VALIDATION --------
    const phoneRegex = /^[0-9]{10}$/;

    if (phone === "") {
        phoneError.textContent = "Contact number is required";
        isValid = false;
    } else if (!phoneRegex.test(phone)) {
        phoneError.textContent = "Enter valid 10-digit number";
        isValid = false;
    }

    // -------- FINAL STEP --------
    if (isValid) {
        goToStep2();
    }
});

document.querySelector(".btn-step-back").addEventListener("click", function () {
    goToStep1();
});



// Book Now Flow
document.getElementById("bookNowBtn").addEventListener("click", async function () {

    const btn = this

    // Spinner UI
    btn.disabled = true
    btn.innerHTML = `Booking...`

    // -------- INPUTS --------
    const petNameInput =
        document.querySelector('[name="petName"]')

    const petAgeInput =
        document.querySelector('[name="petAge"]')

    const appointmentDateInput =
        document.querySelector('[name="appointmentDate"]')

    const appointmentTimeInput =
        document.querySelector('[name="appointmentTime"]')

    // -------- ERRORS --------
    const petNameError =
        document.getElementById("petNameError")

    const petAgeError =
        document.getElementById("petAgeError")

    const appointmentDateError =
        document.getElementById("appointmentDateError")

    const appointmentTimeError =
        document.getElementById("appointmentTimeError")

    // -------- VALUES --------
    const petName =
        petNameInput.value.trim()

    const petAge =
        petAgeInput.value.trim()

    const appointmentDate =
        appointmentDateInput.value.trim()

    const appointmentTime =
        appointmentTimeInput.value.trim()

    // -------- AM / PM --------
    const timeFormat =
        document.querySelector(
            '[name="timeFormat"]:checked'
        ).value

    let isValid = true

    // -------- RESET ERRORS --------
    petNameError.textContent = ""
    petAgeError.textContent = ""
    appointmentDateError.textContent = ""
    appointmentTimeError.textContent = ""

    // -------- PET NAME --------
    if (petName === "") {

        petNameError.textContent =
            "Please Enter Your Pet Name"

        isValid = false
    }

    // -------- PET AGE --------
    if (petAge === "") {

        petAgeError.textContent =
            "Please Enter Your Pet Age"

        isValid = false
    }
    else if (parseInt(petAge) > 30) {

        petAgeError.textContent =
            "Invalid age"

        isValid = false
    }

    // -------- APPOINTMENT DATE --------
    if (appointmentDate === "") {

        appointmentDateError.textContent =
            "Please Set Your Appointment Date"

        isValid = false
    }

    // -------- APPOINTMENT TIME --------
    if (appointmentTime === "") {

        appointmentTimeError.textContent =
            "Please Make Your Appointment Time"

        isValid = false
    }

    // -------- STOP IF INVALID --------
    if (!isValid) {

        btn.disabled = false

        btn.innerHTML =
            `<i class="fa-solid fa-calendar-check me-1"></i> Book Now`

        return
    }

    try {

        // -------- FORMAT TIME --------
        let [hours, minutes] =
            appointmentTime.split(":")

        hours = parseInt(hours)

        let formattedHour =
            hours % 12 || 12

        const finalFormattedTime =
            `${formattedHour}:${minutes} ${timeFormat}`

        // -------- FORM DATA --------
        const data = {

            customerName:
                document.querySelector('[name="customerName"]').value,

            contactNumber:
                document.querySelector('[name="contactNumber"]').value,

            petName:
                document.querySelector('[name="petName"]').value,

            petAge:
                document.querySelector('[name="petAge"]').value,

            breed:
                document.querySelector('[name="breed"]').value,

            service:
                document.querySelector('[name="service"]').value,

            separateService:
                document.querySelector('[name="separateService"]').value,

            otherBreed:
                document.querySelector('[name="otherBreed"]').value,

            appointmentDate:
                document.querySelector('[name="appointmentDate"]').value,

            appointmentTime:
                finalFormattedTime,
        }

        // -------- API CALL --------
        const response =
            await add(data, "/order/new")

        showAlert("success", response.message)

        // -------- WHATSAPP MESSAGE --------
        const phone = "919445437069"

        let message =
            `*New Pet Grooming Booking - Elite Pet Grooming Care*\n\n`

        message += `*Customer Details*\n`

        if (data.customerName)
            message +=
                `Name: ${data.customerName}\n`

        if (data.contactNumber)
            message +=
                `Contact: ${data.contactNumber}\n`

        message += `\n*Pet Details*\n`

        if (data.petName)
            message +=
                `Pet Name: ${data.petName}\n`

        if (data.petAge)
            message +=
                `Pet Age: ${data.petAge}\n`

        if (data.breed)
            message +=
                `Breed: ${data.breed}\n`

        if (data.otherBreed)
            message +=
                `Other Breed: ${data.otherBreed}\n`

        message += `\n*Appointment Details*\n`

        if (data.appointmentDate)
            message +=
                `Date: ${data.appointmentDate}\n`

        if (data.appointmentTime)
            message +=
                `Time: ${data.appointmentTime}\n`

        message += `\n*Service Details*\n`

        if (data.service)
            message +=
                `Service: ${data.service}\n`

        if (data.separateService)
            message +=
                `Separate Service: ${data.separateService}\n`

        message +=
            `\nPlease review the booking and confirm the appointment.`

        const encodedMessage =
            encodeURIComponent(message)

        const whatsappURL =
            `https://wa.me/${phone}?text=${encodedMessage}`

        setTimeout(() => {

            const modalInstance =
                bootstrap.Modal.getInstance(bookingModal)

            if (modalInstance) {
                modalInstance.hide()
            }

            setTimeout(() => {
                window.location.href = whatsappURL
            }, 300)

        }, 1500)

        // -------- RESET FORM --------
        document.querySelectorAll(
            "#bookingModal input, #bookingModal select"
        ).forEach(el => {
            el.value = ""
        })

        // RESET AM
        document.getElementById("amOption").checked = true

    }
    catch (error) {

        showAlert(
            "danger",
            "Something went wrong. Please try again."
        )

    }
    finally {

        btn.disabled = false

        btn.innerHTML =
            `<i class="fa-solid fa-calendar-check me-1"></i> Book Now`
    }

});

// ---------- MODAL ----------
const modalEl = document.getElementById("separateServiceModal")
const serviceInput = document.querySelector('#separateServiceModal [name="service"]')
const separateWrapper = document.getElementById("separateServiceWrappers")

modalEl.addEventListener("show.bs.modal", function (event) {

    const btn = event.relatedTarget

    if (!btn) return

    const selectedService = (btn.getAttribute("data-service") || "").trim()

    serviceInput.value = selectedService

    separateWrapper.classList.add("seperateStepHidden")

    if (selectedService.toLowerCase().includes("separate")) {
        separateWrapper.classList.remove("seperateStepHidden")
    }

})

modalEl.addEventListener("hidden.bs.modal", function () {
    separateWrapper.classList.add("seperateStepHidden")
})

const modalNameInput = document.querySelector('#separateServiceModal [name="customerName"]');
const modalPhoneInput = document.querySelector('#separateServiceModal [name="contactNumber"]');

const modalNameError = document.getElementById("separateNameError");
const modalPhoneError = document.getElementById("separatePhoneError");

// -------- NAME LIVE --------
modalNameInput.addEventListener("input", function () {

    let value = this.value;

    value = value.replace(/[^a-zA-Z\s]/g, '');
    this.value = value;

    const trimmed = value.trim();

    if (trimmed.length === 0) {
        modalNameError.textContent = "";
    }
    else if (trimmed.length < 3) {
        modalNameError.textContent = "Minimum 3 characters required";
    }
    else {
        modalNameError.textContent = "";
    }
});

// -------- PHONE LIVE --------
modalPhoneInput.addEventListener("input", function () {

    let value = this.value;

    value = value.replace(/[^0-9]/g, '');
    this.value = value;

    if (value.length === 0) {
        modalPhoneError.textContent = "";
    }
    else if (value.length < 10) {
        modalPhoneError.textContent = "Must be 10 digits";
    }
    else if (value.length > 10) {
        modalPhoneError.textContent = "Only 10 digits allowed";
    }
    else {
        modalPhoneError.textContent = "";
    }
});

// ---------- OTHER BREED ----------
const separateBreedSelect = document.querySelector('#separateServiceModal [name="breed"]')
const separateBreedWrappers = document.getElementById("separateBreedWrappers")

separateBreedSelect.addEventListener("change", function () {

    const value = this.value.toLowerCase().trim()

    if (value === "others") {
        separateBreedWrappers.classList.remove("stepBreedHidden")
    } else {
        separateBreedWrappers.classList.add("stepBreedHidden")
        document.querySelector('#separateServiceModal [name="otherBreed"]').value = ""
    }

})

// ---------- BOOK NOW ----------
document.getElementById("separateBookNowBtn")
    .addEventListener("click", async function () {

        const btn = this

        try {

            let isValid = true

            // -------- INPUTS --------
            const name =
                modalNameInput.value.trim()

            const phones =
                modalPhoneInput.value.trim()

            const petNameInput =
                document.querySelector(
                    '#separateServiceModal [name="petName"]'
                )

            const petAgeInput =
                document.querySelector(
                    '#separateServiceModal [name="petAge"]'
                )

            const appointmentDateInput =
                document.querySelector(
                    '#separateServiceModal [name="appointmentDate"]'
                )

            const appointmentTimeInput =
                document.querySelector(
                    '#separateServiceModal [name="appointmentTime"]'
                )

            // -------- VALUES --------
            const petName =
                petNameInput.value.trim()

            const petAge =
                petAgeInput.value.trim()

            const appointmentDate =
                appointmentDateInput.value.trim()

            const appointmentTime =
                appointmentTimeInput.value.trim()

            // -------- AM / PM --------
            const timeFormat =
                document.querySelector(
                    '#separateServiceModal [name="timeFormat"]:checked'
                ).value

            // -------- ERRORS --------
            const petNameError =
                document.getElementById("separatePetNameError")

            const petAgeError =
                document.getElementById("separatePetAgeError")

            const appointmentDateError =
                document.getElementById("separateAppointmentDateError")

            const appointmentTimeError =
                document.getElementById("separateAppointmentTimeError")

            // -------- RESET ERRORS --------
            modalNameError.textContent = ""
            modalPhoneError.textContent = ""

            petNameError.textContent = ""
            petAgeError.textContent = ""

            appointmentDateError.textContent = ""
            appointmentTimeError.textContent = ""

            // -------- NAME CHECK --------
            if (name === "") {

                modalNameError.textContent =
                    "Name is required"

                isValid = false
            }
            else if (name.length < 3) {

                modalNameError.textContent =
                    "Minimum 3 characters required"

                isValid = false
            }

            // -------- PHONE CHECK --------
            const phoneRegex = /^[0-9]{10}$/

            if (phones === "") {

                modalPhoneError.textContent =
                    "Contact number is required"

                isValid = false
            }
            else if (!phoneRegex.test(phones)) {

                modalPhoneError.textContent =
                    "Enter valid 10-digit number"

                isValid = false
            }

            // -------- PET NAME --------
            if (petName === "") {

                petNameError.textContent =
                    "Please Enter your Pet Name"

                isValid = false
            }

            // -------- PET AGE --------
            if (petAge === "") {

                petAgeError.textContent =
                    "Please Enter your Pet Age"

                isValid = false
            }
            else if (parseInt(petAge) > 30) {

                petAgeError.textContent =
                    "Invalid age"

                isValid = false
            }

            // -------- APPOINTMENT DATE --------
            if (appointmentDate === "") {

                appointmentDateError.textContent =
                    "Please Set Your Appointment Date"

                isValid = false
            }

            // -------- APPOINTMENT TIME --------
            if (appointmentTime === "") {

                appointmentTimeError.textContent =
                    "Please Make Your Appointment Time"

                isValid = false
            }

            // -------- BREED VALIDATION --------
            const breedSelect =
                document.querySelector(
                    '#separateServiceModal [name="breed"]'
                )

            const breedError =
                document.getElementById("separateBreedError")

            const breed =
                breedSelect.value.trim()

            breedError.textContent = ""

            if (
                !separateWrapper.classList.contains(
                    "seperateStepHidden"
                )
            ) {

                if (breed === "") {

                    breedError.textContent =
                        "Please select a Breed"

                    isValid = false
                }
            }

            // -------- STOP IF INVALID --------
            if (!isValid) {
                return
            }

            // -------- LOADING --------
            btn.disabled = true
            btn.innerHTML = `Booking...`

            // -------- FORMAT TIME --------
            let [hours, minutes] =
                appointmentTime.split(":")

            hours = parseInt(hours)

            let formattedHour =
                hours % 12 || 12

            const finalFormattedTime =
                `${formattedHour}:${minutes} ${timeFormat}`

            // -------- FORM DATA --------
            const data = {

                customerName:
                    modalNameInput.value,

                contactNumber:
                    modalPhoneInput.value,

                petName:
                    petName,

                petAge:
                    petAge,

                breed:
                    breed,

                service:
                    document.querySelector(
                        '#separateServiceModal [name="service"]'
                    ).value,

                separateService:
                    document.querySelector(
                        '#separateServiceModal [name="separateService"]'
                    ).value,

                otherBreed:
                    document.querySelector(
                        '#separateServiceModal [name="otherBreed"]'
                    ).value,

                appointmentDate:
                    appointmentDate,

                appointmentTime:
                    finalFormattedTime,
            }

            // -------- API CALL --------
            const response =
                await add(data, "/order/new")

            showAlert("success", response.message)

            // -------- WHATSAPP --------
            const phone = "919445437069"

            let message =
                `*New Pet Grooming Booking - Elite Pet Grooming Care*\n\n`

            // CUSTOMER
            message += `*Customer Details*\n`

            if (data.customerName)
                message +=
                    `Name: ${data.customerName}\n`

            if (data.contactNumber)
                message +=
                    `Contact: ${data.contactNumber}\n`

            // PET
            message += `\n*Pet Details*\n`

            if (data.petName)
                message +=
                    `Pet Name: ${data.petName}\n`

            if (data.petAge)
                message +=
                    `Pet Age: ${data.petAge}\n`

            if (data.breed)
                message +=
                    `Breed: ${data.breed}\n`

            if (data.otherBreed)
                message +=
                    `Other Breed: ${data.otherBreed}\n`

            // APPOINTMENT
            message += `\n*Appointment Details*\n`

            if (data.appointmentDate)
                message +=
                    `Date: ${data.appointmentDate}\n`

            if (data.appointmentTime)
                message +=
                    `Time: ${data.appointmentTime}\n`

            // SERVICE
            message += `\n*Service Details*\n`

            if (data.service)
                message +=
                    `Service: ${data.service}\n`

            if (data.separateService)
                message +=
                    `Separate Service: ${data.separateService}\n`

            message +=
                `\nPlease review the booking and confirm the appointment.`

            const url =
                `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

            setTimeout(() => {

                const modalInstance =
                    bootstrap.Modal.getInstance(
                        separateServiceModal
                    )

                if (modalInstance) {
                    modalInstance.hide()
                }

                setTimeout(() => {
                    window.location.href = url
                }, 300)

            }, 1500)

            // -------- RESET FORM --------
            document.querySelectorAll(
                "#separateServiceModal input, #separateServiceModal select"
            ).forEach(el => {
                el.value = ""
            })

            // RESET AM
            document.getElementById(
                "separateAmOption"
            ).checked = true

            separateWrapper.classList.add(
                "seperateStepHidden"
            )

        }
        catch (err) {

            showAlert(
                "danger",
                "Something went wrong"
            )

        }
        finally {

            btn.disabled = false

            btn.innerHTML =
                `<i class="fa-solid fa-calendar-check me-1"></i> Book Now`
        }

    });

// Entrance Modal
setTimeout(() => {
    let entranceModal = new bootstrap.Modal(document.getElementById('bookingModal'));
    entranceModal.show();
}, 2000);


//==========================================//Service section GSAP scroll  ==========================================//

const wrapper = document.querySelector(".scrollImgWrapper");
const track = document.querySelector(".imgTrack");

window.addEventListener("load", () => {
    const imgs = track.querySelectorAll("img");
    const wrapperWidth = wrapper.offsetWidth;

    let trackWidth = 0;
    imgs.forEach(img => trackWidth += img.offsetWidth);

    // Calculate how many times to clone to fill wrapper + seamless
    const repeatCount = Math.ceil(wrapperWidth / trackWidth) + 1;

    for (let i = 0; i < repeatCount; i++) {
        imgs.forEach(img => track.appendChild(img.cloneNode(true)));
    }

    // Recalculate track width (original only for scroll distance)
    let originalTrackWidth = 0;
    imgs.forEach(img => originalTrackWidth += img.offsetWidth);

    // GSAP animation
    let scrollAnim = gsap.to(track, {
        x: -originalTrackWidth,
        duration: 90,
        ease: "linear",
        repeat: -1
    });

    // Pause on hover
    wrapper.addEventListener("mouseenter", () => scrollAnim.pause());
    wrapper.addEventListener("mouseleave", () => scrollAnim.resume());
});

const waFloating = document.getElementById("waFloating");


// function to check mobile
function isMobile() {
    return window.innerWidth <= 425;
}

// BOOKING MODAL
bookingModal.addEventListener("show.bs.modal", function () {
    if (isMobile() && waFloating) {
        waFloating.style.display = "none";
    }
});

bookingModal.addEventListener("hidden.bs.modal", function () {
    if (isMobile() && waFloating) {
        waFloating.style.display = "flex";
    }
});

// SEPARATE SERVICE MODAL
const separateModal = document.getElementById("separateServiceModal");

separateModal.addEventListener("show.bs.modal", function () {
    if (isMobile() && waFloating) {
        waFloating.style.display = "none";
    }
});

separateModal.addEventListener("hidden.bs.modal", function () {
    if (isMobile() && waFloating) {
        waFloating.style.display = "flex";
    }
});

// Current Year
document.getElementById("currentYear").textContent = new Date().getFullYear();


