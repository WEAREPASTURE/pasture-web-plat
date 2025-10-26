export type EmailTemplate =
  | 'TICKET_PURCHASE_CONFIRMATION'
  | 'TRADER_APPLICATION_RECEIVED'
  | 'TRADER_ACCOUNT_CREATED'
  | 'TRADER_APPLICATION_REJECTED'
  | 'TRADER_APPLICATION_WAITLISTED'
  | 'BANK_TRANSFER_INSTRUCTIONS'
  | 'PAYMENT_RECEIVED'
  | 'PAYMENT_FAILED'
  | 'EVENT_APPLICATION_APPROVED'
  | 'EVENT_APPLICATION_WAITLISTED'
  | 'EVENT_APPLICATION_REJECTED'
  | 'INSURANCE_EXPIRY_NOTIFICATION'
  | 'PASSWORD_RESET'
  | 'EVENT_CANCELLATION'
  | 'EVENT_RESCHEDULED'
  | 'EVENT_REMINDER'
  | 'CONTACT_FORM_CONFIRMATION'
  | 'NEWSLETTER_SUBSCRIPTION'
  | 'CUSTOMER_ACCOUNT_CREATED'
  | 'CUSTOMER_ORDER_RECEIPT'
  | 'ADMIN_EVENT_SUMMARY'
  | 'INSURANCE_DOCUMENT_APPROVED'
  | 'INSURANCE_DOCUMENT_REJECTED'
  | 'EVENT_FEEDBACK_REQUEST'
  | 'WELCOME'
  | 'EVENT_CONFIRMATION'
  | 'CONTACT_RESPONSE'
  | 'PASSWORD_CHANGED'
  | 'EMAIL_VERIFICATION'
  | 'CRAFT_MOOKET_APPLICATION_RECEIVED'
  | 'ADMIN_CRAFT_MOOKET_APPLICATION'
  | 'APPLICATION_STATUS_UPDATE'
  | 'application-status-approved'
  | 'application-status-rejected'
  | 'application-status-waitlisted';

export interface BaseEmailData {
  baseUrl?: string;
}

export interface EmailVerificationData extends BaseEmailData {
  email: string;
  verificationLink: string;
  name?: string;
}

export interface PasswordResetEmailData extends BaseEmailData {
  email: string;
  resetLink: string;
  name?: string;
}

export interface PasswordChangedEmailData extends BaseEmailData {
  email: string;
  name?: string;
}

export interface EventApplicationStatusData extends BaseEmailData {
  trader: {
    name: string;
    email: string;
    businessName: string;
  };
  event: {
    title: string;
    date: Date;
    location: string;
  };
  application: {
    status: 'approved' | 'rejected' | 'waitlisted';
    feedback?: string;
  };
}

export interface EventCancellationData extends BaseEmailData {
  event: {
    title: string;
    date: Date;
    location: string;
  };
  reason?: string;
  refundInformation?: string;
  contactEmail: string;
}

export interface EventRescheduledData extends BaseEmailData {
  event: {
    title: string;
    oldDate: Date;
    newDate: Date;
    location: string;
  };
  reason?: string;
}

export interface EventReminderData extends BaseEmailData {
  recipient: {
    name: string;
    email: string;
  };
  event: {
    title: string;
    date: Date;
    time: string;
    location: string;
    instructions?: string;
  };
}

export interface PaymentReceivedData extends BaseEmailData {
  payment: {
    amount: number;
    reference: string;
    date: Date;
    method: string;
    items?: Array<{
      description: string;
      amount: number;
    }>;
  };
  event?: {
    title: string;
    date: Date;
  };
  trader?: {
    name: string;
    businessName: string;
  };
}

export interface PaymentFailedData extends BaseEmailData {
  event: {
    title: string;
    date: Date;
  };
  payment: {
    amount: number;
    reference: string;
    attemptDate: Date;
    method: string;
    reason: string;
    deadline?: Date;
  };
}

export interface TicketPurchaseData extends BaseEmailData {
  purchase: {
    reference: string;
    date: Date;
    totalAmount: number;
  };
  event: {
    title: string;
    date: Date;
    time: string;
    location: string;
    instructions?: string;
  };
  ticketDetails: Array<{
    type: string;
    quantity: number;
    price: number;
  }>;
  qrCode?: string;
}

export interface TraderApplicationData {
  businessName: string;
  contactName: string;
  email: string;
  phoneNumber: string;
  aboutBusiness: string;
  applicationDate: Date;
  status: string;
  to?: string;
  subject?: string;
  attachmentUrls?: string[];
  eventName?: string;
  eventDate?: string;
  eventLocation?: string;
  notes?: string;
  loginUrl?: string;
  rejectionReason?: string;
}

export interface TraderAccountData extends BaseEmailData {
  name: string;
  email: string;
  businessName: string;
  tempPassword?: string;
}

export interface ContactFormConfirmationData extends BaseEmailData {
  name: string;
  email: string;
  subject: string;
  message: string;
  referenceNumber: string;
}

export interface CustomerAccountData extends BaseEmailData {
  name: string;
  email: string;
  tempPassword?: string;
  loginUrl: string;
}

export interface CustomerOrderReceiptData extends BaseEmailData {
  order: {
    id: string;
    date: Date;
    items: Array<{
      name: string;
      quantity: number;
      price: number;
    }>;
    totalAmount: number;
    paymentMethod: string;
  };
  customer: {
    name: string;
    email: string;
  };
}

export interface WelcomeEmailData extends BaseEmailData {
  name: string;
  email: string;
}

export interface EventConfirmationEmailData extends BaseEmailData {
  name: string;
  email: string;
  event: {
    title: string;
    date: Date;
    location: string;
  };
}

export interface ContactResponseEmailData extends BaseEmailData {
  name: string;
  email: string;
  subject: string;
  message: string;
  response: string;
}

export interface NewsletterSubscriptionEmailData extends BaseEmailData {
  email: string;
}

export interface ApplicationStatusUpdateData extends BaseEmailData {
  email: string;
  applicationType: string;
  applicationDate: string; 
  businessName: string;
  contactName: string;
  status: string;
  eventTitle: string;
  notes: string;
  contactEmail: string;
}

export type EmailData =
  | EmailVerificationData
  | PasswordResetEmailData
  | PasswordChangedEmailData
  | EventApplicationStatusData
  | EventCancellationData
  | EventRescheduledData
  | EventReminderData
  | PaymentReceivedData
  | PaymentFailedData
  | TicketPurchaseData
  | TraderApplicationData
  | TraderAccountData
  | ContactFormConfirmationData
  | CustomerAccountData
  | CustomerOrderReceiptData
  | WelcomeEmailData
  | EventConfirmationEmailData
  | ContactResponseEmailData
  | NewsletterSubscriptionEmailData
  | ApplicationStatusUpdateData;