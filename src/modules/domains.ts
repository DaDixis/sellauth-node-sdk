import { SellAuthClient } from '../client';

export class DomainsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all domains for a shop */
    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/domains` 
        );
    }

    /** Create a new domain for the shop */
    async create(shopId: number | string, domainName: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/domains`,
            { "domain": domainName }
        );
    }

    /** Retrieve a specific domain by its ID */
    async get(shopId: number | string, domainId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/domains/${domainId}` 
        );
    }

    /** Delete a specific domain by its ID */
    async delete(shopId: number | string, domainId: number | string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/domains/${domainId}` 
        );
    }
}
