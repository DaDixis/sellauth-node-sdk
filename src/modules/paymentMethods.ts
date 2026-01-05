import { SellAuthClient } from '../client';

export class PaymentMethodsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all payment methods for a shop */
    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/payment-methods` 
        );
    }

    /** Retrieve a specific payment method */
    async get(shopId: number | string, paymentMethodId: number) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/payment-methods/${paymentMethodId}` 
        );
    }

    /** Create a new payment method */
    async create(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/payment-methods`,
            data
        );
    }

    /** Update a specific payment method */
    async update(shopId: number | string, paymentMethodId: number, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/payment-methods/${paymentMethodId}`,
            data
        );
    }

    /** Delete a specific payment method */
    async delete(shopId: number | string, paymentMethodId: number) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/payment-methods/${paymentMethodId}` 
        );
    }

    /** Toggle the active status of a payment method */
    async toggle(shopId: number | string, paymentMethodId: number) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/payment-methods/${paymentMethodId}/toggle` 
        );
    }

    /** Update the order of payment methods */
    async updateOrder(shopId: number | string, paymentMethods: Record<string, any>[]) {
        const payload = { "paymentMethods": paymentMethods };
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/payment-methods/order`,
            payload
        );
    }
}
