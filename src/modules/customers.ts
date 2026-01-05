import { SellAuthClient } from '../client';

export class CustomersModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all customers for a shop with optional filters */
    async list(
        shopId: number | string,
        options?: {
            page?: number;
            perPage?: number;
            orderColumn?: string;
            orderDirection?: string;
            id?: string;
            email?: string;
            discordId?: string;
            discordUsername?: string;
            subscribed?: string;
        }
    ) {
        const body: any = {};

        if (options) {
            if (options.page !== undefined) body["page"] = options.page;
            if (options.perPage !== undefined) body["perPage"] = options.perPage;
            if (options.orderColumn) body["orderColumn"] = options.orderColumn;
            if (options.orderDirection) body["orderDirection"] = options.orderDirection;
            if (options.id) body["id"] = options.id;
            if (options.email) body["email"] = options.email;
            if (options.discordId) body["discord_id"] = options.discordId;
            if (options.discordUsername) body["discord_username"] = options.discordUsername;
            if (options.subscribed) body["subscribed"] = options.subscribed;
        }

        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/customers`,
            undefined,
            body
        );
    }

    /** Add or deduct balance for a customer */
    async editBalance(
        shopId: number | string,
        customerId: string,
        amount: number,
        description?: string
    ) {
        const body: any = { "amount": amount };
        if (description) {
            body["description"] = description;
        }

        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/customers/${customerId}/balance`,
            body
        );
    }
}
