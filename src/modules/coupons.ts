import { SellAuthClient } from '../client';

export class CouponsModule {
    constructor(private client: SellAuthClient) {}

    /** Get all coupons */
    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/coupons` 
        );
    }

    /** Get a specific coupon */
    async get(shopId: number | string, couponId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/coupons/${couponId}` 
        );
    }

    /** Create a new coupon */
    async create(
        shopId: number | string,
        code: string,
        isGlobal: boolean,
        discount: number,
        type: string,
        disableIfVolumeDiscount: boolean,
        options?: {
            maxUses?: number;
            maxUsesPerCustomer?: number;
            minInvoicePrice?: number;
            startDate?: string;
            expirationDate?: string;
            allowedEmails?: string[];
            items?: Record<string, any>[];
        }
    ) {
        const body: any = {
            "code": code,
            "global": isGlobal,
            "discount": discount,
            "type": type,
            "disable_if_volume_discount": disableIfVolumeDiscount,
        };

        if (options) {
            if (options.maxUses !== undefined) body["max_uses"] = options.maxUses;
            if (options.maxUsesPerCustomer !== undefined) body["max_uses_per_customer"] = options.maxUsesPerCustomer;
            if (options.minInvoicePrice !== undefined) body["min_invoice_price"] = options.minInvoicePrice;
            if (options.startDate) body["start_date"] = options.startDate;
            if (options.expirationDate) body["expiration_date"] = options.expirationDate;
            if (options.allowedEmails) body["allowed_emails"] = options.allowedEmails;
            if (options.items) body["items"] = options.items;
        }

        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/coupons`,
            body
        );
    }

    /** Update a coupon */
    async update(
        shopId: number | string,
        couponId: string,
        code: string,
        isGlobal: boolean,
        discount: number,
        type: string,
        disableIfVolumeDiscount: boolean,
        options?: {
            maxUses?: number;
            maxUsesPerCustomer?: number;
            minInvoicePrice?: number;
            startDate?: string;
            expirationDate?: string;
            allowedEmails?: string[];
            items?: Record<string, any>[];
        }
    ) {
        const body: any = {
            "code": code,
            "global": isGlobal,
            "discount": discount,
            "type": type,
            "disable_if_volume_discount": disableIfVolumeDiscount,
        };

        if (options) {
            if (options.maxUses !== undefined) body["max_uses"] = options.maxUses;
            if (options.maxUsesPerCustomer !== undefined) body["max_uses_per_customer"] = options.maxUsesPerCustomer;
            if (options.minInvoicePrice !== undefined) body["min_invoice_price"] = options.minInvoicePrice;
            if (options.startDate) body["start_date"] = options.startDate;
            if (options.expirationDate) body["expiration_date"] = options.expirationDate;
            if (options.allowedEmails) body["allowed_emails"] = options.allowedEmails;
            if (options.items) body["items"] = options.items;
        }

        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/coupons/${couponId}/update`,
            body
        );
    }

    /** Delete a specific coupon */
    async delete(shopId: number | string, couponId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/coupons/${couponId}` 
        );
    }

    /** Delete all used coupons */
    async deleteUsed(shopId: number | string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/coupons/used` 
        );
    }
}
