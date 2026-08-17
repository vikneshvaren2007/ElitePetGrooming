import FormValidator from "../utils/formValidator.js";


const validator = new FormValidator("#inquiryForm", {
    name: "required|min:3",
    phone: "required|number|min:10|max:10"
});



document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("inquiryForm");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const isValid = await validator.validateForm();
        if (!isValid) return;

        const submitBtn = form.querySelector("button[type='submit']");
        const originalBtnText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `Sending...`;
        try {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            const response = await add(data, "/inquiry/new");
            if (response.status === "success") {
                showAlert("success", response.message);
                form.reset();
            } else {
                throw response.message || "Something went wrong!";
            }
        } catch (error) {
            showAlert("danger", error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
});