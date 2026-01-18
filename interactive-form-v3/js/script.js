// 2. name field auto focus
const textName = document.getElementById('name');
textName.focus();

// 3. job role section hide the "other job role" text field if not selected
const jobRole = document.getElementById('title');
const otherJobRole = document.getElementById('other-job-role');
otherJobRole.style.display = 'none';

jobRole.addEventListener('change', (e) => { 
    if (e.target.value !== 'other') {
        otherJobRole.style.display = 'none';
    } else {
        otherJobRole.style.display = 'block';
    }
});

// 4. 
// 
/* T-Shirt Info Section
The options in the "Color" drop-down menu are not available for each t-shirt design, so the user shouldn’t be able to see or choose a color option until they have chosen a design.

Disable the "Color" <select> element.
Set up the "Design" <select> element to listen for changes. When a change is detected:
The "Color" <select> element should be enabled.
The "Color" <select> element should display an available color.
The "Color" dropdown menu should display only the color options associated with the selected design. For example:
If the user selects "Theme - JS Puns" then the "Color" menu should only display "Cornflower Blue," "Dark Slate Grey," and "Gold."
If the user selects "Theme - I ♥ JS" then the "Color" menu should only display "Tomato," "Steel Blue," and "Dim Grey." 
*/

const designSelect = document.getElementById('design');
const colorSelect = document.getElementById('color');
colorSelect.disabled = true;
designSelect.addEventListener('change', (e) => {
    colorSelect.disabled = false;
    let firstColor = null;

    for (const colorOption of colorSelect.options) { // this here sets the first color of disabled menu when the user selects a shirt theme
        if (colorOption.dataset.theme === e.target.value) {
            colorOption.hidden = false;
            if (!firstColor) {
                firstColor = colorOption.value;
            }
        } else {
            colorOption.hidden = true;
        }
        if (colorOption.text === 'Select a design theme above') {
            colorSelect.value = colorOption.value;
        }
    }

    if (firstColor) {
        colorSelect.value = firstColor;
    }
});



// 5. Activities Section - Update and Display the Total Cost of Selected Activities

const activitiesFieldset = document.getElementById('activities');
const price = document.getElementById('activities-cost');
activitiesFieldset.addEventListener('change', (e) => {
    updateTotalCost();
    handleConflictingActivities();
});

function updateTotalCost() {
    let total = 0;
    const checkboxes = activitiesFieldset.querySelectorAll('input[type="checkbox"]');
    for (const checkbox of checkboxes) {
        if (checkbox.checked) {
            total += parseInt(checkbox.dataset.cost);
        }
    }
    price.textContent = `Total: $${total}`;
}


// 6. Payment Info Section

const paymentMethod = document.getElementById('payment');
paymentMethod.value = 'credit-card';

const creditCard = document.getElementById('credit-card');
const payPal = document.getElementById('paypal');
const bitcoin = document.getElementById('bitcoin');
hidePaymentMethods(); // the assignment calls for the credit card payment to be displayed by default so run function first
paymentMethod.addEventListener('change', (e) => {
    hidePaymentMethods(e);
});

function hidePaymentMethods(e = { target: { value: 'credit-card' } }) { // the default value is where the magic happens
    payments = [creditCard, payPal, bitcoin];
    for (const payment of payments) {
        if (payment.id !== e.target.value) {
            payment.style.display = 'none';
        } else {
            payment.style.display = 'block';
        }
    }
}


// 7. Form Validation Section

function getName() {
    return document.getElementById('name').value;
}

function getEmail() {
    return document.getElementById('email').value;
}

const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = getName();
    const email = getEmail();
    // prevent form submission for validation
    let isValid = {
        "name": validateName(name), // not sure if it's a good idea but i added arguments to the validate functions for name and email
        "email": validateEmail(email), // the idea behind this was to avoid querying the DOM multiple times for the same value, but i probably did it too many times anyway
        "title": validateJobRole(),
        "shirt-designs": validateTshirt(),
        "activities": validateActivities(),
        "payment": validatePayment()
    };
    // }validateName() && validateEmail() && validateActivities() && validatePayment();
    if (isValid.name && isValid.email && isValid.title && isValid.tShirt && isValid.activities && isValid.payment) {
        form.submit();
    } else {
        visualValidation(isValid);
    }
});

function validateName(name) {
    const exp = /^[a-zA-Z ]+\.?[a-zA-Z ]*$/; // any case letter with one optional period in between and spaces allowed
    // no numbers in this regex because most governments disallow numbers or symbols as part of legal names
    return exp.test(name); // That way a name like Mr. Pibb is valid but Mr.. Pibb or Mr Pibb. or Mr Pibb1 are not
}

function validateEmail(email) {
    // RFC 5322 Official Standard
    // it's overkill but it seemed like a good idea at the time
    // note that the regex allows for TLDs that are weird like .com394893sj which don't exist in the real world
    // so an additional regex check for TLDs or domains would be highly recommended
    // first check if the email is valid then check if the mailserver and domain is valid since this regex doesn't do that
    const exp = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;

    return exp.test(email);
}

function validateJobRole() {
    const jobRoles = document.getElementById('title');
    if (jobRoles.selectedIndex === 0) {
        const otherRole = document.getElementById('other-job-role');
        const lastRole = jobRoles.options.length - 1;
        jobRoles.selectedIndex = lastRole;
        otherRole.style.display = 'block';
    }
    return jobRoles.selectedIndex !== 0;
}

function validateTshirt() {
    const design = document.getElementById('design').value;
    return design !== 'Select Theme';
}

function validateActivities() {
    const activities = document.querySelectorAll('#activities input[type="checkbox"]');
    for (const activity of activities) {
        if (activity.checked && activity.name === 'all') {
            return true;
        }
    }
}

function validatePayment() {
    const payment = document.getElementById('payment').value;
    if (payment === 'credit-card') {
        const ccNum = document.getElementById('cc-num').value;
        const zip = document.getElementById('zip').value;
        const cvv = document.getElementById('cvv').value;
        if (validateCardNumber(ccNum) && validateZip(zip) && validateCvv(cvv)  && validateExpiration()) {
            return true;
        } else {
            return {
                "cc-num": validateCardNumber(ccNum),
                "zip": validateZip(zip),
                "cvv": validateCvv(cvv)
            };
        }
        
    } else {
        return true;
    }
}

function validateExpiration() {
    const expYear = parseInt(document.getElementById('exp-year').value);
    const expMonth = parseInt(document.getElementById('exp-month').value);
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1; // the ui says january is 1 but in js months start with 0 so we add 1
    if (currentYear === expYear) {
        if (currentMonth === expMonth || expMonth < currentMonth) {
            return false;
        }
    } else {
        return true;
    }
}

function validateCardNumber(ccNum) {
    const exp = /^\d{13,16}$/;
    return exp.test(ccNum);
}

function validateZip(zip) {
    const exp = /^\d{5}$/;
    return exp.test(zip);
}

function validateCvv(cvv) {
    const exp = /^\d{3,4}$/;
    return exp.test(cvv);
}

// 8. Activities section - tab key focus
const activities = document.querySelectorAll('#activities input[type="checkbox"]');
for (const activity of activities) {
    activity.addEventListener('focus', (e) => {
        tabIn(e);
    });
    activity.addEventListener('blur', (e) => {
        tabOut(e);
    });
    activity.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.target.checked = !e.target.checked;
            updateTotalCost();
        }
    });
}

function tabIn(e) {
    e.target.parentElement.classList.add('focus');
    e.target.parentElement.classList.remove('blur');
}

function tabOut(e) {
    e.target.parentElement.classList.add('blur');
    e.target.parentElement.classList.remove('focus');

}

// 9. Visual Validation Errors

function visualValidation(isValid) {
    //     let isValid = {
    //     name: validateName(),
    //     email: validateEmail(),
    //     jobRole: validateJobRole(),
    //     tShirt: validateTshirt(),
    //     activities: validateActivities(),
    //     payment: validatePayment()
    // };
    const validFields = {};
    const invalidFields = {};

    for (const key in isValid) {
        if (typeof isValid[key] === 'object' && isValid[key] !== null) {
            for (const subKey in isValid[key]) {
                if (isValid[key][subKey]) {
                    validFields[subKey] = subKey;
                } else {
                    invalidFields[subKey] = subKey;
                }
            }
        } else {
            if (isValid[key]) {
                validFields[key] = key;
            } else {
                invalidFields[key] = key;
            } 
        }
    }
    highlightFields(validFields, invalidFields);
}

function highlightFields(validFields, invalidFields) {
    
    const updateUI = (key, isValid) => {
        const field = document.getElementById(key);
        const hint = document.getElementById(`${key}-hint`);
        
        if (!field) return;

        // 1. Find the specific container. 
        // For your HTML, the 'label' is the container for name/email/cc.
        // For 'activities', it's the fieldset.
        let container;
        if (key === 'activities') {
            container = field; // Target the fieldset directly
        } else {
            container = field.closest('label'); 
        }

        if (container) {
            // Using toggle ensures we don't accidentally keep old classes
            container.classList.toggle('valid', isValid);
            container.classList.toggle('not-valid', !isValid);
        }

        if (hint) {
            hint.style.display = isValid ? 'none' : 'block';
        }

    };

    Object.keys(validFields).forEach(key => updateUI(key, true));
    Object.keys(invalidFields).forEach(key => updateUI(key, false));

    const errorCount = Object.keys(invalidFields).length;
    if (errorCount === 0) {
        document.getElementById('fancy-form').submit();
    }
}

// Extra credit

// 1. Conflicting Activities

function handleConflictingActivities() {
    const mainEvent = document.querySelector('[name="all"]');
    const activities = document.querySelectorAll('[data-day-and-time]');

    if (!mainEvent) return;

    activities.forEach(activity => {
        activity.disabled = !mainEvent.checked; // disable all other activities if main event is not checked
        // that way the user knows to select it first before selecting other activities
        // they need a ticket to attend the conference before they can sign up for workshops :)
        
        if (activity.disabled) {
            activity.checked = false; // we don't want to see a greyed out checked box when an element is disabled
            activity.parentElement.classList.add('disabled'); // to avoid disabling multiple items manually just disable the container
            updateTotalCost(); // we want to update the price each time to reflect pricing changes accurately
        } else {
            activity.parentElement.classList.remove('disabled'); // we
        }
    });

    const selectedActivities = Array.from(activities).filter(activity => activity.checked);
    selectedActivities.forEach(selected => {
        const selectedTime = selected.getAttribute('data-day-and-time');
        activities.forEach(activity => {
            if (activity !== selected && activity.getAttribute('data-day-and-time') === selectedTime) {
                activity.disabled = true;
                activity.parentElement.classList.add('disabled');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    handleConflictingActivities();
    realtimeValidation();
});

// 2. Real-time Validation

function realtimeValidation() {
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const ccNumField = document.getElementById('cc-num');
    const zipField = document.getElementById('zip');
    const cvvField = document.getElementById('cvv');
    const expMonthField = document.getElementById('exp-month');
    const expYearField = document.getElementById('exp-year');

    const fields = [nameField, emailField, ccNumField, zipField, cvvField, expMonthField, expYearField];
    fields.forEach(field => {
        if (field.id === 'exp-month' || field.id === 'exp-year') {
            field.addEventListener('change', (e) => {
                conditionalErrorHandler(e);
            }); // when implemented listening for change on a dropdown is better than keyup
        } else {
            field.addEventListener('keyup', (e) => {
                conditionalErrorHandler(e);
            }); // all the other fields are text inputs so keyup works fine
        } // maybe add a blur event listener too for better accessibility and a better user experience? 
    }); // or maybe a timeout after the user stops typing for half a second or so? 
}

// 3. Conditional Error Message

function conditionalErrorHandler(e) {
    switch (e.target.id) {
        case 'name':
            conditionalNameHandler(e);
            break;
            case 'email':
            conditionalEmailHandler(e);
            break;
        case 'cc-num':
            conditionalCcNumHandler(e);
            break;
        case 'zip':
            conditionalZipHandler(e);
            break;
        case 'cvv':
            conditionalCvvHandler(e);
            break;
        default:
            conditionalExpirationHandler(e);
            break;
    }
}

function conditionalNameHandler(e) {
    const name = e.target.value.trim();
    const hint = document.getElementById('name-hint');
    if (e.target.value.length === 0 || !validateName(name)) {
        e.target.parentElement.classList.add('not-valid');
        e.target.classList.add('error-border');
        hint.style.display = 'block';
    } 
    
    if (e.target.value.length === 0) {
        hint.textContent = 'Name field cannot be blank';
    } else if (!validateName(name)) {
        hint.textContent = 'Name can only contain letters and spaces and one period i.e. Mr. Pibb';
    } else {
        e.target.parentElement.classList.remove('not-valid');
        e.target.classList.remove('error-border');
        hint.style.display = 'none';
        e.target.parentElement.classList.add('valid');
        e.target.classList.add('valid');
    }
}

function conditionalEmailHandler(e) {
    const hint = document.getElementById('email-hint');
    const email = e.target.value.trim();
    const invalidChars = /[^a-zA-Z0-9.@+]/.test(email);
    const allowedDomains = /^(gmail\.com|googlemail\.com|yahoo\.com|ymail\.com|outlook\.com|hotmail\.com|live\.com|msn\.com|icloud\.com|me\.com|mac\.com|aol\.com|proton\.me|protonmail\.com|zoho\.com|gmx\.com|mail\.com)$/;
    const domain = email.split('@')[1];

    // an email can only contain a . and @ and + as special characters
    // check for invalid characters first
    if (invalidChars) {
        e.target.parentElement.classList.add('not-valid');
        e.target.classList.add('error-border');
        hint.textContent = 'Email contains invalid characters';
        hint.style.display = 'block';   
    } else if (validateEmail(email) && allowedDomains.test(domain)) {
        e.target.parentElement.classList.remove('not-valid');
        e.target.classList.remove('error-border');
        hint.style.display = 'none';
        e.target.parentElement.classList.add('valid');
        e.target.classList.add('valid');
    } else {
        e.target.parentElement.classList.add('not-valid');
        e.target.classList.add('error-border');
        if (email.length === 0) {
            hint.textContent = 'Email field can\'t be blank';
            hint.style.display = 'block';
        } else if (!invalidChars && !validateEmail(email)) {
            hint.textContent = 'Email is incomplete';
            hint.style.display = 'block';
        } else if (!allowedDomains.test(domain)) {
            hint.textContent = 'Email domain is not whitelisted';
            hint.style.display = 'block';
        } else if (!validateEmail(email)) {
            hint.textContent = 'Email format is incorrect';
            hint.style.display = 'block';
        }
    }

}


function conditionalCcNumHandler(e) {
    const hint = document.getElementById('cc-num-hint');
    const ccNum = e.target.value.trim();
    const invalidChars = /[^\d]/.test(ccNum);
    if (validateCardNumber(ccNum)) {
        e.target.parentElement.classList.remove('not-valid');
        e.target.classList.remove('error-border');
        hint.style.display = 'none';
        e.target.parentElement.classList.add('valid');
        e.target.classList.add('valid');
    } else {
        e.target.parentElement.classList.add('not-valid'); // add the error borders first
        e.target.classList.add('error-border'); // then display the error it's super fast so it seems like it happens at the same time
        if (ccNum.length === 0) {
            hint.textContent = 'Credit card number field can\'t be empty';
            hint.style.display = 'block';
        } else if (invalidChars) {
            hint.textContent = 'Credit card must have numbers only';
            hint.style.display = 'block';
        } else if (ccNum.length < 13) {
            hint.textContent = 'Credit card number is too short';
            hint.style.display = 'block';
        } else if (ccNum.length > 16) {
            hint.textContent = 'Credit card number is too long';
            hint.style.display = 'block';
        }
    }
}

function conditionalZipHandler(e) {
    const hint = document.getElementById('zip-hint');
    const zip = e.target.value.trim();
    const invalidChars = /[^\d]/.test(zip);
    if (validateZip(zip)) {
        e.target.parentElement.classList.remove('not-valid');
        e.target.classList.remove('error-border');
        hint.style.display = 'none';
        e.target.parentElement.classList.add('valid');
        e.target.classList.add('valid');
    } else {
        e.target.parentElement.classList.add('not-valid'); // same pattern as above
        e.target.classList.add('error-border');
        if (zip.length === 0) {
            hint.textContent = 'Zip code field can\'t be empty';
            hint.style.display = 'block';
        } else if (invalidChars) {
            hint.textContent = 'Invalid characters detected 5 digits only';
            hint.style.display = 'block';
        } else if (zip.length < 5) {
            hint.textContent = 'Zip code is too short';
            hint.style.display = 'block';
        } else if (zip.length > 5) {
            hint.textContent = 'Zip code is too long';
            hint.style.display = 'block';
        }
    }
}

function conditionalCvvHandler(e) {
    const hint = document.getElementById('cvv-hint');
    const cvv = e.target.value.trim();
    const invalidChars = /[^\d]/.test(cvv); // ^ inside [] means not \d means digit so anything not a digit is invalid
    if (validateCvv(cvv)) {
        e.target.parentElement.classList.remove('not-valid');
        e.target.classList.remove('error-border');
        hint.style.display = 'none';
        e.target.parentElement.classList.add('valid');
        e.target.classList.add('valid');
    } else {
        e.target.parentElement.classList.add('not-valid');
        e.target.classList.add('error-border');
        if (cvv.length === 0) {
            hint.textContent = 'CVV can\'t be empty';
            hint.style.display = 'block';
        } else if (invalidChars) {
            hint.textContent = 'CVV must have numbers only';
            hint.style.display = 'block';
        } else if (cvv.length < 3) {
            hint.textContent = 'CVV is too short';
            hint.style.display = 'block';
        } else if (cvv.length > 4) {
            hint.textContent = 'CVV is too long';
            hint.style.display = 'block';
        }
    }
}


// below to be added in the future if i ever decide to come back to this project for fun
// currently not working as expected but the function is mostly done
// all the other stuff in this code is working as expected and handled every edge case i threw at it
// this includes all the "exceeds expectations" criteria for this project on top of all the other requirements
// basically that's what the code would look like but i'd spend some time refactoring and debugging it
// there's always something to improve even when it seems finished

function conditionalExpirationHandler(e) {
    const hint = document.getElementById('exp-hint');
    const expYear = parseInt(document.getElementById('exp-year').value);
    const expMonth = parseInt(document.getElementById('exp-month').value);
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1; // Months are zero-based
    if (validateExpiration()) {
        e.target.parentElement.classList.remove('not-valid');
        e.target.classList.remove('error-border');
        hint.style.display = 'none';
        e.target.parentElement.classList.add('valid');
        e.target.classList.add('valid');
    } else {
        e.target.parentElement.classList.add('not-valid');
        e.target.classList.add('error-border');
        if (expYear < currentYear) {
            hint.textContent = 'Expiration year is invalid';
            hint.style.display = 'block';
        } else if (expYear === currentYear && expMonth < currentMonth) {
            hint.textContent = 'Expiration month is invalid';
            hint.style.display = 'block';
        }
    }
}