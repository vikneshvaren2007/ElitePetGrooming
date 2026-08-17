export default class FormValidator {

    constructor(formSelector, rules, options = {}) {
        this.form = document.querySelector(formSelector);
        this.rules = this.parseRules(rules);

        // For async validators (ex: check email already exists)
        this.asyncRules = options.asyncRules || {};

        // Detect invalid-feedback even if not next sibling
        this.feedbackSelector = options.feedbackSelector || ".invalid-feedback";

        // Support Select2 or custom controls
        this.customControls = options.customControls || [];

        this.setupLiveValidation();
    }

    /***********************************************************
     * Parse rule string → rule objects
     ***********************************************************/
    parseRules(rules) {
        const parsed = {};

        for (let field in rules) {
            parsed[field] = rules[field].split("|").map(rule => {
                if (rule.includes(":")) {
                    const [name, value] = rule.split(":");
                    return { rule: name, value };
                }
                return { rule };
            });
        }
        return parsed;
    }

    /***********************************************************
     * Live validation setup
     ***********************************************************/
    setupLiveValidation() {
        for (let fieldId in this.rules) {
            const input = document.getElementById(fieldId);
            if (!input) continue;

            // for Select2, trigger validation on change
            if (this.customControls.includes(fieldId)) {
                $(input).on("change", () => this.validateField(fieldId));
            }

            input.addEventListener("input", () => this.validateField(fieldId));
        }
    }

    /***********************************************************
     * Validate entire form (sync + async)
     ***********************************************************/
    async validateForm() {
        let isValid = true;

        for (let fieldId in this.rules) {
            const ok = await this.validateField(fieldId);
            if (!ok) isValid = false;
        }

        return isValid;
    }

    /***********************************************************
     * Validate single field
     ***********************************************************/
    async validateField(fieldId) {
        const input = document.getElementById(fieldId);
        const value = this.getInputValue(input, fieldId);
        const rules = this.rules[fieldId];

        // run synchronous rules
        for (let { rule, value: param } of rules) {
            const error = this.runRule(rule, value, param);

            if (error) {
                this.setInvalid(input, error);
                return false;
            }
        }

        // async rules
        if (this.asyncRules[fieldId]) {
            const error = await this.asyncRules[fieldId](value);
            if (error) {
                this.setInvalid(input, error);
                return false;
            }
        }

        this.setValid(input);
        return true;
    }

    /***********************************************************
     * Value extraction for various input types
     ***********************************************************/
    getInputValue(input, fieldId) {
        if (!input) return "";

        if (input.type === "checkbox") return input.checked ? "1" : "";
        if (input.type === "radio") {
            const checked = this.form.querySelector(`input[name='${input.name}']:checked`);
            return checked ? checked.value : "";
        }
        if (input.type === "file") {
            return input.files && input.files.length ? input.files[0] : null;
        }

        // Select2 & normal selects
        if (this.customControls.includes(fieldId)) {
            return $(input).val();
        }

        return input.value.trim();
    }

    /***********************************************************
     * Sync rule logic
     ***********************************************************/
    runRule(rule, value, param) {
        switch (rule) {
            case "required":
                return value ? null : "This field is required.";

            case "email":
                return /\S+@\S+\.\S+/.test(value)
                    ? null
                    : "Enter a valid email.";

            case "min":
                return value.length >= parseInt(param)
                    ? null
                    : `Minimum ${param} characters required.`;

            case "max":
                return value.length <= parseInt(param)
                    ? null
                    : `Maximum ${param} characters allowed.`;

            case "number":
                return /^\d+$/.test(value)
                    ? null
                    : "Numbers only.";

            case "date":
                return value ? null : "Please select a valid date.";

            case "regex":
                const regex = new RegExp(param);
                return regex.test(value)
                    ? null
                    : "Invalid format.";
        }
        return null;
    }

    /***********************************************************
     * Bootstrap helpers
     ***********************************************************/
    setInvalid(input, message) {
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");

        let feedback = input.closest("div").querySelector(this.feedbackSelector);
        if (feedback) feedback.innerText = message;
    }

    setValid(input) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
    }

    /***********************************************************
     * PREVIOUS: handleServerErrors(...) re-implemented HERE
     ***********************************************************/
    showServerErrors(errorMap) {
        const fields = Object.keys(errorMap);

        // show errors for matched fields
        fields.forEach((fieldId) => {
            const input = document.getElementById(fieldId);
            if (!input) return;
            this.setInvalid(input, errorMap[fieldId]);
        });

        // reset other fields
        for (let fieldId in this.rules) {
            if (!fields.includes(fieldId)) {
                const input = document.getElementById(fieldId);
                this.setValid(input);
                input.classList.remove("is-invalid");
            }
        }
    }

    /***********************************************************
     * Reset whole form
     ***********************************************************/
    reset() {
        for (let fieldId in this.rules) {
            const input = document.getElementById(fieldId);
            if (!input) continue;
            input.classList.remove("is-valid", "is-invalid");
        }
    }
}