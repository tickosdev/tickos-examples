# Tickos Examples

Practical examples demonstrating how to use the Tickos SDK for Node.js.

## Prerequisites

- Node.js 16.0.0 or higher
- A Tickos account with an API key

## Getting Started

### 1. Create a Tickos Account

Visit [tickos.dev](https://tickos.dev) to create your account and obtain your API key.

### 2. Install Dependencies

```bash
npm install tickos
```

### 3. Configure Your API Key

Edit the example files and replace `your_api_key_here` with your actual API key:

```javascript
const tickos = new Tickos({
  apiKey: 'sk_your_actual_api_key'
});
```

Also update the `inbox_email` in `create-ticket.js` and the `from` email in `send-email.js` with your configured values.

## Examples

### Create a Ticket

Creates a support ticket in your Tickos inbox.

```bash
npm run create-ticket
```

**File:** `create-ticket.js`

This example demonstrates:
- Initializing the Tickos client
- Creating a ticket with customer information
- Adding metadata for tracking
- Handling errors

### Send an Email

Sends a transactional email with tracking enabled.

```bash
npm run send-email
```

**File:** `send-email.js`

This example demonstrates:
- Sending HTML and plain text emails
- Enabling open and click tracking
- Adding custom metadata
- Error handling

## API Documentation

For complete API documentation, visit the [Tickos SDK repository](https://www.npmjs.com/package/tickos).

### Key Configuration Options

**Tickos Client:**
```javascript
const tickos = new Tickos({
  apiKey: 'your_api_key',
  baseUrl: 'https://tickos.dev' // Optional, defaults to production
});
```

**Creating Tickets:**
```javascript
await tickos.tickets.create({
  subject: string,           // Required
  message: string,           // Required
  customer_email: string,    // Required
  customer_name: string,     // Optional
  inbox_email: string,       // Required - Your inbox
  priority: string,          // Optional: 'low' | 'normal' | 'high' | 'urgent'
  metadata: object          // Optional
});
```

**Sending Emails:**
```javascript
await tickos.emails.send({
  from: string,             // Required - Verified sender
  to: string,               // Required
  subject: string,          // Required
  html: string,             // Optional - HTML content
  text: string,             // Optional - Plain text
  metadata: object,         // Optional
  track_opens: boolean,     // Optional - Default: false
  track_clicks: boolean     // Optional - Default: false
});
```

## Error Handling

All examples include basic error handling. The SDK throws specific error types:

- `TickosAuthError` - Authentication failures
- `TickosValidationError` - Invalid parameters
- `TickosApiError` - API request failures

## License

MIT