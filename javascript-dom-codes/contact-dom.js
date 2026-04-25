document.getElementById('contactForm').addEventListener('submit', async e => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            const response = await fetch('http://localhost:3000/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    to: 'yourownaddress@gmail.com',
                    subject: `Message from ${name}`,
                    text: message,
                    replyTo: email
                })
            });

            const result = await response.json();
            alert(result.message || result.error);
        });