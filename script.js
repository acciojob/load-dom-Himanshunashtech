//your JS code here. If required.
document.addEventListener('DOMContentLoaded', function() {
    const messageElement = document.createElement('div');
    messageElement.textContent = 'DOM load success';
    messageElement.style.cssText = `
        font-family: Arial, sans-serif;
        font-size: 24px;
        color: green;
        text-align: center;
        margin-top: 50px;
        font-weight: bold;
    `;
    
    
    document.body.appendChild(messageElement);
});