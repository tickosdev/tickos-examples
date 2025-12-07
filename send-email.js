import { Tickos } from 'tickos';

// Initialize Tickos client with your API key
const tickos = new Tickos({
  apiKey: 'your_api_key_here' // Replace with your actual API key
});

async function sendEmail() {
  try {
    console.log('Sending email...');
    
    const result = await tickos.emails.send({
      from: 'noreply@yourdomain.tickos.dev', // Your verified sender email
      to: 'recipient@example.com',
      subject: 'Welcome to Tickos',
      html: '<h1>Hello!</h1><p>This is a test email sent using the Tickos SDK.</p>',
      text: 'Hello! This is a test email sent using the Tickos SDK.',
      metadata: {
        campaign: 'welcome-series',
        source: 'tickos-examples'
      },
      track_opens: true,
      track_clicks: true
    });

    console.log('Email sent successfully!');
    console.log('Email ID:', result.id);
    console.log('Status:', result.status);
    
  } catch (error) {
    console.error('Error sending email:', error.message);
  }
}

sendEmail();
