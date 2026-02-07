// =============================
// 1. RECIPE TOGGLE SYSTEM
// =============================
class RecipeToggler {
    constructor() {
        this.toggleButtons = document.querySelectorAll('.toggle-btn');
        this.init();
    }
    
    init() {
        this.toggleButtons.forEach(button => {
            button.addEventListener('click', () => {
                const recipeContainer = button.closest('.recipe');
                const version = button.dataset.version;
                
                // Update active button
                this.toggleButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Show/hide recipe versions
                const versions = recipeContainer.querySelectorAll('.recipe-version');
                versions.forEach(v => v.style.display = 'none');
                
                const activeVersion = recipeContainer.querySelector(`#${version}-version`);
                if (activeVersion) {
                    activeVersion.style.display = 'block';
                }
            });
        });
    }
}

// =============================
// 2. CALORIE CALCULATOR
// =============================
class CalorieCalculator {
    constructor() {
        this.age = document.getElementById('age');
        this.height = document.getElementById('height');
        this.weight = document.getElementById('weight');
        this.gender = document.getElementById('gender');
        this.activity = document.getElementById('activity');
        this.calculateBtn = document.getElementById('calculate-btn');
        this.resultDiv = document.getElementById('calculator-result');
        
        if (this.calculateBtn) {
            this.calculateBtn.addEventListener('click', () => this.calculate());
        }
    }
    
    calculate() {
        const age = parseInt(this.age.value);
        const height = parseInt(this.height.value);
        const weight = parseInt(this.weight.value);
        
        if (!age || !height || !weight) {
            alert('Please fill all fields');
            return;
        }
        
        // BMR Formula (Mifflin-St Jeor)
        let bmr;
        if (this.gender.value === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }
        
        // Activity multiplier
        const activityMultipliers = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            active: 1.725,
            veryActive: 1.9
        };
        
        const tdee = bmr * activityMultipliers[this.activity.value];
        
        // Display results
        this.resultDiv.innerHTML = `
            <h4>📊 Your Results:</h4>
            <p><strong>BMR:</strong> ${Math.round(bmr)} calories/day (basal metabolic rate)</p>
            <p><strong>TDEE:</strong> ${Math.round(tdee)} calories/day (total daily energy expenditure)</p>
            <div class="recommendations">
                <p><strong>To maintain weight:</strong> ${Math.round(tdee)} cal/day</p>
                <p><strong>To lose weight (0.5kg/week):</strong> ${Math.round(tdee - 500)} cal/day</p>
                <p><strong>To gain weight (0.5kg/week):</strong> ${Math.round(tdee + 500)} cal/day</p>
            </div>
        `;
        this.resultDiv.style.display = 'block';
    }
}

// =============================
// 3. PDF GENERATOR (Shopping List)
// =============================
class PDFGenerator {
    constructor() {
        this.generateBtn = document.getElementById('generate-pdf');
        this.checkboxes = document.querySelectorAll('.checklist input');
        
        if (this.generateBtn) {
            this.generateBtn.addEventListener('click', () => this.generatePDF());
        }
    }
    
    generatePDF() {
        const selectedItems = [];
        this.checkboxes.forEach(cb => {
            if (cb.checked) {
                selectedItems.push(cb.parentElement.textContent.trim());
            }
        });
        
        if (selectedItems.length === 0) {
            alert('Please select items first');
            return;
        }
        
        // Create PDF using jsPDF
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Title
            doc.setFontSize(18);
            doc.setTextColor(46, 139, 87); // Green color
            doc.text("DORM NUTRITION GUIDE", 20, 20);
            
            doc.setFontSize(14);
            doc.setTextColor(0, 0, 0);
            doc.text("Shopping List", 20, 30);
            
            doc.setFontSize(10);
            doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 38);
            
            // Line
            doc.setDrawColor(46, 139, 87);
            doc.line(20, 42, 190, 42);
            
            // Items
            doc.setFontSize(12);
            let yPos = 52;
            
            selectedItems.forEach((item, index) => {
                doc.text(`□ ${item}`, 20, yPos);
                yPos += 8;
            });
            
            // Tips section
            yPos += 10;
            doc.setFontSize(11);
            doc.setTextColor(100, 100, 100);
            doc.text("Tips for smart shopping:", 20, yPos);
            yPos += 7;
            doc.setFontSize(10);
            doc.text("• Buy in bulk (rice, oats, pasta)", 25, yPos); yPos += 6;
            doc.text("• Choose frozen over fresh vegetables", 25, yPos); yPos += 6;
            doc.text("• Compare unit prices", 25, yPos); yPos += 6;
            doc.text("• Don't shop hungry!", 25, yPos);
            
            // Footer
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text("© DormNutritionGuide.com | IB MYP Personal Project", 20, 280);
            
            // Save PDF
            doc.save('dorm-shopping-list.pdf');
            
        } catch (error) {
            // Fallback if jsPDF not loaded
            alert('PDF generated in console (for demo). In production, jsPDF library is required.');
            console.log('SHOPPING LIST PDF CONTENT:');
            console.log('==========================');
            selectedItems.forEach((item, i) => {
                console.log(`${i+1}. ${item}`);
            });
        }
    }
}

// =============================
// 4. CHECKLIST FUNCTIONALITY
// =============================
class ChecklistManager {
    constructor() {
        document.querySelectorAll('.checklist input').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const li = this.parentElement;
                if (this.checked) {
                    li.style.textDecoration = 'line-through';
                    li.style.color = '#888';
                } else {
                    li.style.textDecoration = 'none';
                    li.style.color = '#333';
                }
            });
        });
    }
}

// =============================
// 5. QUESTION FORM
// =============================
class QuestionForm {
    constructor() {
        this.formButton = document.getElementById('submit-question');
        this.textarea = document.getElementById('user-question');
        
        if (this.formButton) {
            this.formButton.addEventListener('click', () => this.submitQuestion());
        }
    }
    
    submitQuestion() {
        if (!this.textarea.value.trim()) {
            alert('Please enter your question before submitting.');
            return;
        }
        
        // In a real project, send to server
        // For demo, store in localStorage and show success
        const questions = JSON.parse(localStorage.getItem('dormQuestions') || '[]');
        questions.push({
            question: this.textarea.value,
            date: new Date().toISOString()
        });
        localStorage.setItem('dormQuestions', JSON.stringify(questions));
        
        alert('✅ Thank you! Your question has been submitted.\nWe\'ll respond within 48 hours.');
        this.textarea.value = '';
        
        console.log('Total questions submitted:', questions.length);
    }
}

// =============================
// 6. SMOOTH SCROLLING
// =============================
class SmoothScroller {
    constructor() {
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 20,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// =============================
// 7. INITIALIZE EVERYTHING
// =============================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Dorm Nutrition Guide initialized');
    
    // Initialize all systems
    new RecipeToggler();
    new CalorieCalculator();
    new PDFGenerator();
    new ChecklistManager();
    new QuestionForm();
    new SmoothScroller();
    
    // Auto-focus first input
    const firstInput = document.querySelector('input');
    if (firstInput) firstInput.focus();
});