import { SellAuthClient } from '../client';

export class AnalyticsModule {
    constructor(private client: SellAuthClient) {}

    /**
     * Retrieves revenue, orders and customers analytics in a given timeframe.
     * GET /v1/shops/{shopId}/analytics
     */
    async get(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/analytics` 
        );
    }

    /**
     * Retrieves graphable analytics data.
     * GET /v1/shops/{shop_id}/analytics/graph
     */
    async graph(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/analytics/graph` 
        );
    }

    /**
     * Retrieves the top 5 products by revenue.
     * GET /v1/shops/{shop_id}/analytics/top-products
     */
    async topProducts(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/analytics/top-products` 
        );
    }

    /**
     * Retrieves the top 5 customers by revenue.
     * GET /v1/shops/{shop_id}/analytics/top-customers
     */
    async topCustomers(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/analytics/top-customers` 
        );
    }
}
