import { SellAuthClient } from '../client';

export class NotificationsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve the latest notifications for a shop */
    async getLatest(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/notifications/latest` 
        );
    }

    /** Retrieve a paginated list of notifications */
    async getPage(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/notifications/page` 
        );
    }

    /** Mark all notifications as read */
    async markAsRead(shopId: number | string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/notifications/mark-as-read` 
        );
    }

    /** Retrieve notification settings for a shop */
    async getSettings(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/notifications/settings` 
        );
    }

    /** Update notification settings for a shop */
    async updateSettings(shopId: number | string, settings: Record<string, any>) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/notifications/settings`,
            settings
        );
    }
}
