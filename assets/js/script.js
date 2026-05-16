// date time
function updateDateTime() {
    const date = new Date();
    document.querySelector('.datetime').textContent = date.toLocaleString();
}
updateDateTime();
setInterval(updateDateTime, 1000);


// Form Validation
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const isValid = name.value.trim() && email.value.trim().includes('@') && message.value.trim();

        if (isValid) {
            alert('Message sent successfully!');
            form.reset();
        } else {
            alert('Please enter your name, a valid email, and a message.');
        }
    });
}
