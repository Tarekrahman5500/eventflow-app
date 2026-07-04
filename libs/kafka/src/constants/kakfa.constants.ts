export const KAFKA_ENVIRONMENT = {
  BROKER: process.env.KAFKA_BROKER ?? 'localhost:9092',
  CLIENT_ID: 'envtflowapp',
  CONSUMER_GROUP: 'envtflowapp-consumer-group',
} as const;

export const KAFKA_TOPICS = {
  USER_REGISTERED: 'user.registered',
  USER_LOGGED_IN: 'user.logged.in',
  PASSWORD_RESET_REQUESTED: 'password.reset.requested',
  PASSWORD_RESET_COMPLETED: 'password.reset.completed',

  EVENT_CREATED: 'event.created',
  EVENT_UPDATED: 'event.updated',
  EVENT_DELETED: 'event.deleted',
  EVENT_CANCELED: 'event.canceled',

  TICKET_PURCHASED: 'ticket.purchased',
  TICKET_CANCELLED: 'ticket.cancelled',
  TICKET_CHECKED_IN: 'ticket.checked.in',

  PAYMENT_COMPLETED: 'payment.completed',
  PAYMENT_FAILED: 'payment.failed',
  PAYMENT_REFUNDED: 'payment.refunded',

  SEND_EMAIL: 'notification.send.email',
  SEND_PUSH: 'notification.send.push',
} as const;

export type KafkaTopicType = (typeof KAFKA_TOPICS)[keyof typeof KAFKA_TOPICS];

export const KAFKA_SERVICE_NAME = 'KAFKA_SERVICE' as const;

export const CONSUMER_GROUPS = {
  AUTH_SERVICE: 'auth-service-group',
  API_GATEWAY: 'api-gateway-group',
  USER_SERVICE: 'user-service-group',
  EVENT_SERVICE: 'event-service-group',
  TICKETS_SERVICE: 'tickets-service-group',
  PAYMENT_SERVICE: 'payment-service-group',
  NOTIFICATION_SERVICE: 'notification-service-group',
} as const satisfies Record<string, string>;
