import { SellAuthClient } from '../client';

export class ProductsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all products for a shop */
    async list(shopId: number | string, params?: Record<string, any>) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/products`,
            undefined,
            params
        );
    }

    /** Retrieve a specific product */
    async get(shopId: number | string, productId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/products/${productId}` 
        );
    }

    /** Create a new product */
    async create(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/products`,
            data
        );
    }

    /** Update a specific product */
    async update(shopId: number | string, productId: string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/${productId}/update`,
            data
        );
    }

    /** Delete a product */
    async delete(shopId: number | string, productId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/products/${productId}` 
        );
    }

    /** Clone a product */
    async clone(shopId: number | string, productId: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/products/${productId}/clone` 
        );
    }

    /** Update stock count of a product variant */
    async updateStock(shopId: number | string, productId: string, variantId: string, data?: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/${productId}/stock/${variantId}`,
            data
        );
    }

    /** Retrieve deliverables for a product or variant */
    async getDeliverables(shopId: number | string, productId: string, variantId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/products/${productId}/deliverables/${variantId}` 
        );
    }

    /** Append deliverables to a product or variant */
    async appendDeliverables(shopId: number | string, productId: string, variantId: string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/${productId}/deliverables/append/${variantId}`,
            data
        );
    }

    /** Overwrite deliverables for a product or variant */
    async overwriteDeliverables(shopId: number | string, productId: string, variantId: string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/${productId}/deliverables/overwrite/${variantId}`,
            data
        );
    }

    /** Update order of products and groups */
    async updateOrder(shopId: number | string, sortedIds: Record<string, any>[]) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/sort`,
            { "sortedIds": sortedIds }
        );
    }

    // Bulk updates
    async bulkUpdateDisabledPaymentMethods(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/disabled-payment-methods`,
            data
        );
    }

    async bulkUpdateCustomFields(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/custom-fields`,
            data
        );
    }

    async bulkUpdateDiscordIntegration(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/discord-integration`,
            data
        );
    }

    async bulkUpdateDescription(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/description`,
            data
        );
    }

    async bulkUpdateInstructions(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/instructions`,
            data
        );
    }

    async bulkUpdateOutOfStockMessage(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/out-of-stock-message`,
            data
        );
    }

    async bulkUpdateSecurity(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/security`,
            data
        );
    }

    async bulkUpdateBadges(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/badges`,
            data
        );
    }

    async bulkUpdateStatus(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/status`,
            data
        );
    }

    async bulkUpdateVisibility(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/visibility`,
            data
        );
    }

    async bulkUpdateLiveStats(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/live-stats`,
            data
        );
    }

    async bulkUpdateFeedbackCoupon(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/feedback-coupon`,
            data
        );
    }

    async bulkUpdateVolumeDiscounts(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/volume-discounts`,
            data
        );
    }

    async bulkUpdateRedirectUrl(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/redirect-url`,
            data
        );
    }

    async bulkUpdateDeliverablesType(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/deliverables-type`,
            data
        );
    }

    async bulkUpdateDeliverablesLabel(shopId: number | string, data: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/products/bulk-update/deliverables-label`,
            data
        );
    }
}
