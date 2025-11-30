// GPA Calculator
class GPACalculator {
    constructor() {
        this.subjects = [];
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('add-subject').addEventListener('click', () => this.addSubject());
        document.getElementById('reset-gpa').addEventListener('click', () => this.resetAll());
        
        // Allow Enter key to add subject
        ['subject-name', 'credits', 'grade'].forEach(id => {
            document.getElementById(id).addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addSubject();
            });
        });
    }

    addSubject() {
        const name = document.getElementById('subject-name').value.trim();
        const credits = parseFloat(document.getElementById('credits').value);
        const grade = parseFloat(document.getElementById('grade').value);

        if (!name || !credits || isNaN(grade)) {
            alert('Please fill in all fields correctly');
            return;
        }

        const subject = {
            id: Date.now(),
            name,
            credits,
            grade
        };

        this.subjects.push(subject);
        this.render();
        this.clearInputs();
    }

    deleteSubject(id) {
        this.subjects = this.subjects.filter(subject => subject.id !== id);
        this.render();
    }

    calculateGPA() {
        if (this.subjects.length === 0) return { gpa: 0, totalCredits: 0 };

        let totalPoints = 0;
        let totalCredits = 0;

        this.subjects.forEach(subject => {
            totalPoints += subject.grade * subject.credits;
            totalCredits += subject.credits;
        });

        const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
        return { gpa: gpa.toFixed(2), totalCredits };
    }

    render() {
        const listContainer = document.getElementById('subjects-list');
        listContainer.innerHTML = '';

        this.subjects.forEach(subject => {
            const div = document.createElement('div');
            div.className = 'subject-item';
            div.innerHTML = `
                <div class="item-info">
                    <strong>${subject.name}</strong>
                    <div class="item-details">
                        Credits: ${subject.credits} | Grade: ${subject.grade.toFixed(1)}
                    </div>
                </div>
                <button class="btn-delete" onclick="gpaCalc.deleteSubject(${subject.id})">Delete</button>
            `;
            listContainer.appendChild(div);
        });

        const { gpa, totalCredits } = this.calculateGPA();
        document.getElementById('gpa-result').textContent = gpa;
        document.getElementById('total-credits').textContent = totalCredits;
    }

    clearInputs() {
        document.getElementById('subject-name').value = '';
        document.getElementById('credits').value = '';
        document.getElementById('grade').value = '';
        document.getElementById('subject-name').focus();
    }

    resetAll() {
        if (this.subjects.length === 0) return;
        
        if (confirm('Are you sure you want to reset all subjects? This cannot be undone.')) {
            this.subjects = [];
            this.render();
            this.clearInputs();
        }
    }
}

// CGPA Calculator
class CGPACalculator {
    constructor() {
        this.semesters = [];
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('add-semester').addEventListener('click', () => this.addSemester());
        document.getElementById('reset-cgpa').addEventListener('click', () => this.resetAll());
        
        // Allow Enter key to add semester
        ['semester-name', 'semester-gpa', 'semester-credits'].forEach(id => {
            document.getElementById(id).addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addSemester();
            });
        });
    }

    addSemester() {
        const name = document.getElementById('semester-name').value.trim();
        const gpa = parseFloat(document.getElementById('semester-gpa').value);
        const credits = parseFloat(document.getElementById('semester-credits').value);

        if (!name || isNaN(gpa) || !credits) {
            alert('Please fill in all fields correctly');
            return;
        }

        if (gpa < 0 || gpa > 4) {
            alert('GPA must be between 0 and 4');
            return;
        }

        const semester = {
            id: Date.now(),
            name,
            gpa,
            credits
        };

        this.semesters.push(semester);
        this.render();
        this.clearInputs();
    }

    deleteSemester(id) {
        this.semesters = this.semesters.filter(semester => semester.id !== id);
        this.render();
    }

    calculateCGPA() {
        if (this.semesters.length === 0) return { cgpa: 0, totalCredits: 0 };

        let totalPoints = 0;
        let totalCredits = 0;

        this.semesters.forEach(semester => {
            totalPoints += semester.gpa * semester.credits;
            totalCredits += semester.credits;
        });

        const cgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
        return { cgpa: cgpa.toFixed(2), totalCredits };
    }

    render() {
        const listContainer = document.getElementById('semesters-list');
        listContainer.innerHTML = '';

        this.semesters.forEach(semester => {
            const div = document.createElement('div');
            div.className = 'semester-item';
            div.innerHTML = `
                <div class="item-info">
                    <strong>${semester.name}</strong>
                    <div class="item-details">
                        GPA: ${semester.gpa.toFixed(2)} | Credits: ${semester.credits}
                    </div>
                </div>
                <button class="btn-delete" onclick="cgpaCalc.deleteSemester(${semester.id})">Delete</button>
            `;
            listContainer.appendChild(div);
        });

        const { cgpa, totalCredits } = this.calculateCGPA();
        document.getElementById('cgpa-result').textContent = cgpa;
        document.getElementById('cgpa-total-credits').textContent = totalCredits;
    }

    clearInputs() {
        document.getElementById('semester-name').value = '';
        document.getElementById('semester-gpa').value = '';
        document.getElementById('semester-credits').value = '';
        document.getElementById('semester-name').focus();
    }

    resetAll() {
        if (this.semesters.length === 0) return;
        
        if (confirm('Are you sure you want to reset all semesters? This cannot be undone.')) {
            this.semesters = [];
            this.render();
            this.clearInputs();
        }
    }
}

// Initialize calculators
const gpaCalc = new GPACalculator();
const cgpaCalc = new CGPACalculator();
