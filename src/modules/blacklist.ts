import { SellAuthClient } from '../client';

export class BlacklistModule {
    constructor(private client: SellAuthClient) {}

    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/blacklist` 
        );
    }

    async create(
        shopId: number | string,
        value: string,
        type: string,
        matchType: string,
        reason?: string
    ) {
        const body: any = {
            "value": value,
            "type": type,
            "match_type": matchType,
        };

        if (reason) {
            body["reason"] = reason;
        }

        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/blacklist`,
            body
        );
    }

    async get(shopId: number | string, blacklistId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/blacklist/${blacklistId}` 
        );
    }

    async delete(shopId: number | string, blacklistId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/blacklist/${blacklistId}` 
        );
    }

    async update(
        shopId: number | string,
        blacklistId: string,
        value: string,
        type: string,
        matchType: string,
        reason?: string
    ) {
        const body: any = {
            "value": value,
            "type": type,
            "match_type": matchType,
        };

        if (reason) {
            body["reason"] = reason;
        }

        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/blacklist/${blacklistId}/update`,
            body
        );
    }
}
