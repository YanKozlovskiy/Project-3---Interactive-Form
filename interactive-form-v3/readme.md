---

### Exceeds Expectations Features

### 1. Real-Time Error Messages
User experience improvement **real-time validation**:
The following fields are affected:

* **Name Field**
* **Email Field**
* **Name Field**
* **Card Number Field**
* **Zip Code Field**
* **CVV Field**

**How it works:**
A 'keyup' event listener is attached to these text input fields. When the event is triggered the corresponding functions are executed for conditional error messages to work correctly.

**UX Benefit:** Immediate feedback, but a drawback is that it's too fast and does not allow for the user to think. 

---

### 2. Conditional Error Messages
I implemented **context-aware error messaging** for the **Email field** to provide more specific guidance to the user.

**Logic Applied:**
The error message changes dynamically based on the state of the input:
* **Empty Field:** If the user attempts to submit or interacts with the field and leaves it empty, the message displays: *"Email field can't be empty"*
* **Invalid Format:** If the user has entered text but it does not follow a valid email format (e.g., missing the `@` or `.com`), the message updates to: *"Please enter a valid email address (e.g., name@example.com)."*
* **Too long or short:** If the user enters a number that is too long or short in length, it notifies the user via error
*"[Card Number] is too [short | long ]"*
**UX Benefit:** The user knows exactly what they need to fix instead of trying to figure it out

---