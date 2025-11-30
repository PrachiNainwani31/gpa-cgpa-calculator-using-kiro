# 🎓 GPA & CGPA Calculator

A modern, responsive web application for calculating GPA (Grade Point Average) and CGPA (Cumulative Grade Point Average). Built with clean JavaScript and a beautiful gradient UI, this calculator helps students track their academic performance with ease.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://your-demo-link.com)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## ✨ Features

### 📊 GPA Calculator
- **Add Subjects** - Input subject name, credit hours, and select grade from dropdown
- **Real-time Calculation** - Automatic GPA calculation based on credit-weighted grades
- **Individual Management** - Delete specific subjects with one click
- **Grade Scale** - Complete A (4.0) to F (0.0) grading system
- **Reset Functionality** - Clear all subjects and start fresh

### 📈 CGPA Calculator
- **Semester Tracking** - Add multiple semesters with GPA and credits
- **Cumulative Calculation** - Automatic CGPA calculation across all semesters
- **Flexible Input** - Supports GPA range from 0.0 to 4.0
- **Easy Management** - Delete individual semesters or reset all data
- **Total Credits Display** - Track cumulative credit hours

### 🎨 Design Highlights
- **Modern Card Layout** - Clean white cards with subtle shadows
- **Gradient Theme** - Beautiful purple gradient background
- **Responsive Design** - Fully mobile-friendly with breakpoints at 768px and 480px
- **Smooth Animations** - Hover effects and transitions throughout
- **14px Rounded Corners** - Consistent border radius for modern look
- **Keyboard Support** - Press Enter to quickly add subjects/semesters

## 📸 Screenshots

> Add screenshots of your calculator here

```
[Desktop View]     [Mobile View]     [Results Display]
```

## 🚀 How to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/gpa-cgpa-calculator.git
   cd gpa-cgpa-calculator
   ```

2. **Open in browser**
   ```bash
   # Simply open the index.html file in your browser
   # On macOS:
   open index.html
   
   # On Windows:
   start index.html
   
   # On Linux:
   xdg-open index.html
   ```

3. **Or use a local server** (optional)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server
   ```

   Then navigate to `http://localhost:8000`

## 🌐 Live Demo

**[View Live Demo](https://your-demo-link.com)** _(Deploy to GitHub Pages, Netlify, or Vercel)_

## 🛠️ Tech Stack

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with Flexbox and Grid
- **Vanilla JavaScript (ES6+)** - Clean, class-based architecture
- **No Dependencies** - Pure frontend, no frameworks required

## 📁 Project Structure

```
gpa-cgpa-calculator/
│
├── index.html          # Main HTML structure with semantic markup
├── style.css           # Responsive CSS with modern design system
├── script.js           # Calculator logic with ES6 classes
├── README.md           # Project documentation
│
└── .kiro/              # Kiro IDE configuration folder
```

## 💡 How Kiro Accelerated Development

This project was built efficiently using **Kiro AI**, which helped streamline the development process:

### Initial Setup
**Prompt:** *"Create a new project structure with the following files: index.html, style.css, script.js, README.md, a .kiro folder. Then generate the full code for a GPA + CGPA calculator..."*

Kiro generated the complete project structure with:
- Semantic HTML5 markup
- Functional calculator logic with ES6 classes
- Basic responsive styling

### Design Enhancement
**Prompt:** *"Improve the design of the GPA/CGPA calculator UI using: card layout, rounded 14px corners, light shadows, spacing and padding, responsive layout..."*

Kiro upgraded the UI with:
- Modern card-based layout
- Consistent 14px border radius
- Professional color scheme and shadows
- Enhanced spacing and typography
- Mobile-first responsive design

### Feature Addition
**Prompt:** *"Add a 'Reset All' button that: clears all subject/semester rows, resets GPA and CGPA results, returns form to initial state..."*

Kiro implemented:
- Reset functionality for both calculators
- Confirmation dialogs to prevent accidental data loss
- Styled reset buttons matching the design system

### Documentation
**Prompt:** *"Write a professional README.md for this GPA/CGPA calculator project..."*

Kiro created comprehensive documentation with all necessary sections.

**Development Time Saved:** ~4-5 hours of manual coding and design iteration

## 🎯 Usage Guide

### Calculating GPA

1. Enter your subject name (e.g., "Mathematics")
2. Input credit hours (e.g., 3)
3. Select your grade from the dropdown (A to F)
4. Click "Add Subject" or press Enter
5. Repeat for all subjects
6. View your calculated GPA and total credits

### Calculating CGPA

1. Enter semester name (e.g., "Fall 2023")
2. Input your semester GPA (0.0 - 4.0)
3. Enter total credits for that semester
4. Click "Add Semester" or press Enter
5. Add all completed semesters
6. View your cumulative CGPA

### Managing Data

- **Delete Individual Items:** Click the "Delete" button on any subject/semester
- **Reset All:** Click "Reset All" button to clear all data (with confirmation)
- **Keyboard Shortcuts:** Press Enter in any input field to quickly add items

## 🌟 Key Features Explained

### Credit-Weighted Calculation
The calculator uses the standard formula:
```
GPA = Σ(Grade Points × Credits) / Σ(Credits)
```

### Responsive Breakpoints
- **Desktop:** Full grid layout (> 768px)
- **Tablet:** Adjusted spacing (768px - 480px)
- **Mobile:** Stacked layout (< 480px)

### Data Validation
- Required fields validation
- GPA range validation (0.0 - 4.0)
- Numeric input validation for credits
- Empty input prevention

## 🔧 Browser Compatibility

| Browser | Version | Supported |
|---------|---------|-----------|
| Chrome  | 90+     | ✅        |
| Firefox | 88+     | ✅        |
| Safari  | 14+     | ✅        |
| Edge    | 90+     | ✅        |

## 📝 Future Enhancements

- [ ] Local storage persistence
- [ ] Export results to PDF
- [ ] Multiple grading systems (4.0, 5.0, 10.0 scales)
- [ ] Dark mode toggle
- [ ] Grade prediction calculator
- [ ] Import/export data as JSON
- [ ] Print-friendly view

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Built with assistance from [Kiro AI](https://kiro.ai)
- Inspired by the need for simple, accessible academic tools
- Design influenced by modern web design principles

---

<div align="center">

**[⬆ Back to Top](#-gpa--cgpa-calculator)**

Made with ❤️ and Kiro AI

</div>
