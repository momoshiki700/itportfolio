const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "all 0.6s ease-out";
    observer.observe(section);
});

function handleContactClick() {
    const btn = document.createElement('button');
    btn.className = 'contact-btn';
    btn.innerHTML = '📩 Connect on LinkedIn';
    btn.style.cssText = `
        background: #2563eb;
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.2s;
    `;
    
    btn.onclick = () => {
        window.open('https://www.linkedin.com/in/your-profile', '_blank');
    };
    
    document.getElementById('contact-placeholder').appendChild(btn);
}

window.addEventListener('DOMContentLoaded', () => {
    handleContactClick();
    console.log("Portfolio UI Enhanced.");
});