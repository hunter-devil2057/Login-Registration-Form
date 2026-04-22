# Advanced Animated Login & Registration Form

A modern, high-aesthetic Login and Registration form featuring sleek animations, a dark-mode glassmorphism design, and comprehensive client-side validation.

![Project Preview](https://raw.githubusercontent.com/hunter-devil2057/Login-Registration-Form/main/preview.png) _(Note: Add your own screenshot here!)_

## 🚀 Features

- **Smooth Reveal Animations**: Uses a complex "sliding-door" background reveal effect between Login and Sign Up states.
- **Complete Client-Side Validation**: Rigorous real-time checking for all input fields using JavaScript Regex.
- **Interactive UI**:
  - **Show/Hide Password**: Clickable eye icons to toggle password visibility.
  - **Floating Labels**: Labels that move gracefully when fields are focused or contain text.
  - **Focus Glow**: 2px cyan border on all sides with a subtle background glow on focus.
  - **Shake Animation**: Visual feedback on failed form submissions.
- **Dark Mode Aesthetic**: A premium dark theme with vibrant cyan (`#0ef`) accents.
- **Responsive Layout**: Optimized spacing and margins to ensure no overlap between error messages and input fields.

## 🛠 Validation Rules

### Username

- Must be at least **3 characters**.
- Must contain at least **one number**.
- Must contain at least **one special character** (`.` or `_` only).
- **Forbidden**: Symbols like `@, #, $, %, ^, &, *` are explicitly restricted.

### Email

- Full regex verification for standard email formats.

### Password

- **Strong Password Requirement**: Minimum **10 characters**.
- Must include at least **one uppercase letter**, **one number**, and **one special character**.

## 💻 Tech Stack

- **HTML5**: Semantic structure.
- **CSS3**: Custom properties (variables), complex transforms, and keyframe animations.
- **JavaScript (Vanilla)**: DOM manipulation, event handling, and Regex validation logic.
- **Icons**: [Boxicons](https://boxicons.com/).

## 📥 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hunter-devil2057/Login-Registration-Form.git
   ```
2. **Navigate to the directory**:
   ```bash
   cd Login-Registration-Form
   ```
3. **Open the project**:
   Simply open `index.html` in any modern web browser.

---

Created by [hunter-devil2057](https://github.com/hunter-devil2057)
