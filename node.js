// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // File upload handling
    const fileInput = document.getElementById('fileInput');
    const uploadBox = document.getElementById('uploadBox');
    const analysisResults = document.getElementById('analysisResults');

    fileInput.addEventListener('change', function(e) {
        const file = e.target.files;
        if (file) {
            handleFileUpload(file);
        }
    });

    // Drag and drop functionality
    uploadBox.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadBox.style.borderColor = '#2563eb';
        uploadBox.style.background = '#f0f9ff';
    });

    uploadBox.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadBox.style.borderColor = '#d1d5db';
        uploadBox.style.background = 'transparent';
    });

    uploadBox.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadBox.style.borderColor = '#d1d5db';
        uploadBox.style.background = 'transparent';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            handleFileUpload(files);
        }
    });
});

// File upload and analysis
function handleFileUpload(file) {
    const fileName = document.getElementById('fileName');
    const analysisTime = document.getElementById('analysisTime');
    const analysisResults = document.getElementById('analysisResults');
    
    // Show loading state
    showLoadingState();
    
    // Simulate file upload and analysis
    setTimeout(() => {
        fileName.textContent = file.name;
        analysisTime.textContent = Analyzed in ${(Math.random() * 3 + 1).toFixed(1)} seconds;
        analysisResults.style.display = 'block';
        
        // Scroll to results
        analysisResults.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Animate results appearance
        animateResults();
    }, 3000);
}

function showLoadingState() {
    const uploadBox = document.getElementById('uploadBox');
    uploadBox.innerHTML = `
        <div class="loading-spinner"></div>
        <h3>Analyzing Document...</h3>
        <p>IBM Watson is processing your legal document</p>
    `;
}

function animateResults() {
    const clauseResults = document.querySelectorAll('.clause-result');
    clauseResults.forEach((result, index) => {
        setTimeout(() => {
            result.style.opacity = '0';
            result.style.transform = 'translateY(20px)';
            result.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                result.style.opacity = '1';
                result.style.transform = 'translateY(0)';
            }, 100);
        }, index * 200);
    });
}

// Helper functions
function openAnalyzer() {
    const analyzerSection = document.getElementById('analyzer');
    if (analyzerSection) {
        analyzerSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// API Integration (Backend Connection)
class ClauseWiseAPI {
    constructor() {
        this.baseURL = '/api/v1';
        this.watsonEndpoint = ${this.baseURL}/analyze;
    }

    async analyzeDocument(file) {
        const formData = new FormData();
        formData.append('document', file);
        
        try {
            const response = await fetch(this.watsonEndpoint, {
                method: 'POST',
                body: formData,
                headers: {
                    'Authorization': Bearer ${this.getAuthToken()}
                }
            });
            
            if (!response.ok) {
                throw new Error(Analysis failed: ${response.statusText});
            }
            
            return await response.json();
        } catch (error) {
            console.error('Document analysis error:', error);
            throw error;
        }
    }

    getAuthToken() {
        // In production, this would retrieve a secure token
        return localStorage.getItem('clausewise_token') || 'demo_token';
    }
}

// Initialize API client
const apiClient = new ClauseWiseAPI();

// Enhanced error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    showErrorMessage('An unexpected error occurred. Please try again.');
});

function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ef4444;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}