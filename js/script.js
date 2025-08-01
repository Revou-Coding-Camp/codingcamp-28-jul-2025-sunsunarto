
function sendContact(e) {
    e.preventDefault();
    const name = document.querySelector('input[name="name"]').value.trim();
    if (!name) {
        alert('Please fill in the name field');
        return;
    }
    const email = document.querySelector('input[name="email"]').value.trim();
    if (!email) {
        alert('Please fill in the email field');
        return;
    }
    const subject = document.querySelector('input[name="subject"]').value.trim();
    if (!subject) {
        alert('Please fill in the subject field');
        return;
    }
    const message = document.querySelector('textarea[name="message"]').value.trim();
    if (!message) {
        alert('Please fill in the message field');
        return;
    }
    const output = document.querySelector('.output');
    output.innerHTML = `
        <h2>Thank you for your message</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Subject: ${subject}</p>
        <p>Message: ${message}</p>
    `;
}

