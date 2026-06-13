document.addEventListener("DOMContentLoaded", () => {
    initPrintFeature();
});

// Print Action Functionality
function initPrintFeature() {
    const printBtn = document.getElementById("print-btn");

    if (printBtn) {
        printBtn.addEventListener("click", () => {
            showToast("🖨️ Opening print dialogue...");
            
            // Wait slightly for toast to register before opening print window
            setTimeout(() => {
                window.print();
            }, 600);
        });
    }
}

// Custom Toast notification helper
function showToast(message) {
    const toast = document.getElementById("notification-toast");
    if (toast) {
        toast.querySelector(".toast-message").textContent = message;
        toast.classList.add("show");
        
        // Automatically hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }
}
