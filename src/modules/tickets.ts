import { SellAuthClient } from '../client';

export class TicketsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all tickets for a shop with optional filters (page, perPage, statuses, etc.) */
    async list(shopId: number | string, filters?: Record<string, any>) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/tickets`,
            undefined,
            filters
        );
    }

    /** Retrieve a specific ticket */
    async get(shopId: number | string, ticketId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/tickets/${ticketId}` 
        );
    }

    /** Create a new ticket */
    async create(shopId: number | string, customerId: string, subject: string, invoiceId?: string) {
        const data: any = { "customer_id": customerId, "subject": subject };
        if (invoiceId) {
            data["invoice_id"] = invoiceId;
        }
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/tickets`,
            data
        );
    }

    /** Close a ticket */
    async close(shopId: number | string, ticketId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/tickets/${ticketId}/close` 
        );
    }

    /** Reopen a ticket */
    async reopen(shopId: number | string, ticketId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/tickets/${ticketId}/reopen` 
        );
    }

    /** Archive a ticket */
    async archive(shopId: number | string, ticketId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/tickets/${ticketId}/archive` 
        );
    }

    /** Unarchive a ticket */
    async unarchive(shopId: number | string, ticketId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/tickets/${ticketId}/unarchive` 
        );
    }

    /** Send a message to a ticket */
    async sendMessage(shopId: number | string, ticketId: string, content: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/tickets/${ticketId}/messages`,
            { "content": content }
        );
    }

    /** Delete a specific message from a ticket */
    async deleteMessage(shopId: number | string, ticketId: string, messageId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/tickets/${ticketId}/messages/${messageId}` 
        );
    }
}
