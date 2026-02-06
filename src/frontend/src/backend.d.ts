import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface Order {
    id: string;
    paymentStatus: string;
    customer: CustomerInfo;
    owner: Principal;
    totalAmount: bigint;
    items: Array<Product>;
}
export interface ShopContact {
    address: string;
    openHours: string;
    phone: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface http_header {
    value: string;
    name: string;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface ContactInquiry {
    id: string;
    name: string;
    message: string;
    phone: string;
}
export interface CustomerInfo {
    name: string;
    address: string;
    phone: string;
}
export interface Product {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    price: bigint;
}
export interface UserProfile {
    name: string;
    address: string;
    phone: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    getAllInquiries(): Promise<Array<ContactInquiry>>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyOrders(): Promise<Array<Order>>;
    getOrder(id: string): Promise<Order>;
    getProduct(id: string): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    getShopContact(): Promise<ShopContact>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchProducts(search: string): Promise<Array<Product>>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    submitContactInquiry(name: string, phone: string, message: string): Promise<void>;
    submitOrder(items: Array<Product>, customer: CustomerInfo, totalAmount: bigint, makeDemoPayment: boolean, sessionId: string | null): Promise<string>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
