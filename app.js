/* ==========================================================================
   REVAMPED APP SCRIPT LOGIC (app.js)
   ========================================================================== */

// --- 1. CODE TEMPLATES DICTIONARY ---
const codeTemplates = {
    aiml: `import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

# Initialize artificial dataset for validation
X = np.random.rand(200, 8)
y = np.random.randint(0, 2, 200)

# Split into Train / Test subsets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.30, random_state=42
)

# Train Classifier utilizing Scikit-learn
print("Initializing Random Forest Classifier...")
clf = RandomForestClassifier(n_estimators=100, max_depth=5)
clf.fit(X_train, y_train)

# Evaluate model performance
score = clf.score(X_test, y_test)
print(f"Model Training Complete! Accuracy: {score * 100:.2f}%")`,

    backend: `const mongoose = require('mongoose');

// Define database schema for developer profiles
const profileSchema = new mongoose.Schema({
    username: { type: String, required: true },
    AKA: String,
    experience: Number,
    focus: String,
    guild: String
});

const Developer = mongoose.model('Developer', profileSchema);

async function initializeServer() {
    console.log("Connecting to MongoDB container cluster...");
    await mongoose.connect('mongodb://localhost:27017/rivoxa');
    console.log("MongoDB connection established successfully!");
    
    // Create new profile record
    const devRecord = await Developer.create({
        username: "AYUSH SHUKLA",
        AKA: "XORNOTFOUND",
        experience: 3,
        focus: "AI/ML (Scikit-Learn)",
        guild: "RIVOXA"
    });
    
    console.log("Record written to RIVOXA DB cluster:", devRecord.username);
}

initializeServer();`,

    frontend: `import 'package:flutter/material.dart';

class RivoxaDashboard extends StatelessWidget {
  final String developerName = "AYUSH SHUKLA";
  final String handle = "XORNOTFOUND";
  
  const RivoxaDashboard({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.grey[900],
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              developerName,
              style: const TextStyle(fontSize: 24, color: Colors.white),
            ),
            Text('@$handle', style: const TextStyle(color: Colors.cyan)),
            const Divider(color: Colors.white30),
            const Text('Status: Building RIVOXA', style: TextStyle(color: Colors.green)),
          ],
        ),
      ),
    );
  }
}`
};

// Console log templates for execution output simulation
const consoleOutputs = {
    aiml: [
        "<span class='text-muted'>[1/5] Initializing Python 3.10 interpreter...</span>",
        "<span class='text-muted'>[2/5] Importing numpy & scikit-learn models...</span>",
        "<span class='text-neon-cyan'>[3/5] training_set: 140 samples | test_set: 60 samples.</span>",
        "<span class='text-neon-cyan'>[4/5] Running RandomForestClassifier fitting loop...</span>",
        "<span class='text-success'>[5/5] Success: Model Training Complete! Accuracy: 88.33%</span>",
        "<span class='text-rgb fw-bold'>[OUTPUT] Process exited with status code 0.</span>"
    ],
    backend: [
        "<span class='text-muted'>[1/5] Booting node.js runtime container...</span>",
        "<span class='text-muted'>[2/5] Requiring mongoose dependencies...</span>",
        "<span class='text-neon-cyan'>[3/5] Connecting to mongodb://127.0.0.1:27017/rivoxa...</span>",
        "<span class='text-neon-cyan'>[4/5] Connection successful. Creating document...</span>",
        "<span class='text-success'>[5/5] Inserted profile record of AYUSH SHUKLA (XORNOTFOUND)</span>",
        "<span class='text-rgb fw-bold'>[OUTPUT] Process exited with status code 0.</span>"
    ],
    frontend: [
        "<span class='text-muted'>[1/5] Launching Flutter compiler toolchain...</span>",
        "<span class='text-muted'>[2/5] Resolving pubspec.yaml dependencies...</span>",
        "<span class='text-neon-cyan'>[3/5] Compiling Android & iOS rendering trees...</span>",
        "<span class='text-neon-cyan'>[4/5] Widget build complete. Hot-reload listener initialized.</span>",
        "<span class='text-success'>[5/5] Rendered RivoxaDashboard component inside frame wrapper.</span>",
        "<span class='text-rgb fw-bold'>[OUTPUT] Process exited with status code 0.</span>"
    ]
};

// --- 2. COMPILE LOGIC CONTROLLER ---
let activeLanguage = 'aiml';
let compilingActive = false;

function setCodeEditor(langKey) {
    if (!codeTemplates[langKey]) return;
    
    activeLanguage = langKey;
    document.getElementById('codeEditorContent').textContent = codeTemplates[langKey];
    
    // Reset console box text
    document.getElementById('compilerConsoleOutput').innerHTML = 
        `Loaded template: ${langKey === 'aiml' ? 'scikit_model.py' : langKey === 'backend' ? 'mongoose_db.js' : 'AppScreen.dart'}. Click "RUN CODE" to compile.`;
}

function executeCodeSimulation() {
    if (compilingActive) return;
    compilingActive = true;
    
    const consoleBox = document.getElementById('compilerConsoleOutput');
    const runBtn = document.getElementById('runCodeBtn');
    
    // Disable button visually
    runBtn.disabled = true;
    runBtn.innerHTML = `<i class="fas fa-spinner fa-spin me-1"></i> COMPILING...`;
    
    consoleBox.innerHTML = "<span class='text-warning'>[COMPILING] Parsing code tokens and syntax structures...</span><br>";
    
    const logs = consoleOutputs[activeLanguage];
    let logIndex = 0;
    
    function printNextLog() {
        if (logIndex < logs.length) {
            consoleBox.innerHTML += logs[logIndex] + "<br>";
            consoleBox.scrollTop = consoleBox.scrollHeight;
            logIndex++;
            setTimeout(printNextLog, 600); // 600ms latency between debugger steps
        } else {
            // Restore run button
            runBtn.disabled = false;
            runBtn.innerHTML = `<i class="fas fa-play me-1"></i> RUN CODE`;
            compilingActive = false;
        }
    }
    
    setTimeout(printNextLog, 800);
}


// --- 3. DOM LOAD INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Load initial code template
    setCodeEditor('aiml');
    
    // Set active class selectors for tabs
    document.querySelectorAll('.compiler-tab').forEach(tabBtn => {
        tabBtn.addEventListener('click', (e) => {
            if (compilingActive) return; // Lock tab switches during run
            
            document.querySelectorAll('.compiler-tab').forEach(t => t.classList.remove('active'));
            const clickedTab = e.currentTarget;
            clickedTab.classList.add('active');
            
            setCodeEditor(clickedTab.dataset.lang);
        });
    });
    
    // Run simulation button listener
    document.getElementById('runCodeBtn').addEventListener('click', () => {
        executeCodeSimulation();
    });

    // Navigation Active scroll spy indicator
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const targets = document.querySelectorAll('.nav-target');
        let currentActiveSectionId = 'about';
        
        targets.forEach(target => {
            const rect = target.getBoundingClientRect();
            if (rect.top <= 180) {
                currentActiveSectionId = target.id;
            }
        });
        
        document.querySelectorAll('.navbar-custom .nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentActiveSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});
