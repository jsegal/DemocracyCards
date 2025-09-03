export interface TwilioConfig {
  accountSid: string;
  authToken: string;
  fromNumber: string;
}

export class TwilioService {
  private config: TwilioConfig;

  constructor(config: TwilioConfig) {
    this.config = config;
  }

  async sendSMS(to: string, message: string): Promise<boolean> {
    try {
      // In a real implementation, use the Twilio SDK
      // For now, simulate SMS sending
      console.log(`Sending SMS to ${to}: ${message}`);
      
      // Simulate API call
      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${this.config.accountSid}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from(`${this.config.accountSid}:${this.config.authToken}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          From: this.config.fromNumber,
          To: to,
          Body: message,
        }),
      });

      return response.ok;
    } catch (error) {
      console.error('SMS send error:', error);
      return false;
    }
  }
}

export function createTwilioService(): TwilioService | null {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;

  if (!accountSid || !authToken || !fromNumber) {
    return null;
  }

  return new TwilioService({ accountSid, authToken, fromNumber });
}
