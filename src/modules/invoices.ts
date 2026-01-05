import { SellAuthClient } from '../client';

export class InvoicesModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all invoices for a shop with optional filters */
    async list(shopId: number | string, params?: Record<string, any>) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/invoices`,
            undefined,
            params
        );
    }

    /** Retrieve a specific invoice */
    async get(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/invoices/${invoiceId}` 
        );
    }

    /** Mark an invoice as archived */
    async archive(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/invoices/${invoiceId}/archive` 
        );
    }

    /** Mark an invoice as unarchived */
    async unarchive(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/invoices/${invoiceId}/unarchive` 
        );
    }

    /** Cancel an invoice */
    async cancel(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/invoices/${invoiceId}/cancel` 
        );
    }

    /** Refund an invoice */
    async refund(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/invoices/${invoiceId}/refund` 
        );
    }

    /** Unmark an invoice as refunded */
    async unrefund(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/invoices/${invoiceId}/unrefund` 
        );
    }

    /** Update the invoice dashboard note */
    async updateDashboardNote(shopId: number | string, invoiceId: string, note: string) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/invoices/${invoiceId}/dashboard-note`,
            { "note": note }
        );
    }

    /** Retrieve the PDF of the invoice */
    async getPdf(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/invoices/${invoiceId}/pdf` 
        );
    }

    /** Process an invoice */
    async process(shopId: number | string, invoiceId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/invoices/${invoiceId}/process` 
        );
    }

    /** Replace delivered items in an invoice */
    async replaceDelivered(shopId: number | string, invoiceId: string, invoiceItemId: number, replacements: Record<string, any>) {
        const payload = { "invoice_item_id": invoiceItemId, "replacements": replacements };
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/invoices/${invoiceId}/replace-delivered`,
            payload
        );
    }
}
