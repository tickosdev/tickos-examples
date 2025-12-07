import { Tickos } from 'tickos';

// Initialize Tickos client with your API key
const tickos = new Tickos({
  apiKey: 'your_api_key_here' // Replace with your actual API key
});

async function createTicket() {
  try {
    console.log('Creating ticket...');
    
    const ticket = await tickos.tickets.create({
      subject: 'Example support ticket',
      message: 'This is a test ticket created using the Tickos SDK',
      customer_email: 'customer@example.com',
      customer_name: 'John Doe',
      inbox_email: 'support@yourdomain.tickos.dev', // Your inbox email
      priority: 'normal',
      metadata: {
        source: 'tickos-examples',
        environment: 'test'
      }
    });

    console.log('Ticket created successfully!');
    console.log('Ticket ID:', ticket.id);
    console.log('Subject:', ticket.subject);
    console.log('Status:', ticket.status);
    console.log('Priority:', ticket.priority);
    
  } catch (error) {
    console.error('Error creating ticket:', error.message);
  }
}

createTicket();
