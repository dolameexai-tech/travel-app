export interface Booking {
  id: string;
  hotelId: string;
  userId: string;
  checkIn: Date;
  checkOut: Date;
  rooms: number;
  guests: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  specialRequest?: string;
  paymentMethod: string;
  createdAt: Date;
}

export interface PaymentCard {
  id: string;
  cardNumber: string;
  holderName: string;
  expiryDate: string;
  cvv: string;
  type: "visa" | "mastercard" | "amex";
}

export interface Transaction {
  id: string;
  type: "transfer" | "withdraw" | "payment";
  amount: number;
  currency: string;
  status: "success" | "failed" | "pending";
  recipientName?: string;
  createdAt: Date;
}
