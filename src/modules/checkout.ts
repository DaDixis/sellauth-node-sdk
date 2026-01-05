import { SellAuthClient } from '../client';

export class CheckoutModule {
    constructor(private client: SellAuthClient) {}

    /**
     * Create a new checkout session for the shop.
     * POST /v1/shops/{shop_id}/checkout
     */
    async create(
        shopId: number | string,
        cart: Array<Record<string, any>>,
        options?: {
            ip?: string;
            countryCode?: string;
            userAgent?: string;
            asn?: number;
            email?: string;
            discordUserId?: string;
            discordUserUsername?: string;
            discordAccessToken?: string;
            discordRefreshToken?: string;
            coupon?: string;
            gateway?: string;
            newsletter?: boolean;
            affiliate?: string;
        }
    ) {
        const body: any = {
            "cart": cart,
        };

        if (options) {
            if (options.ip) body["ip"] = options.ip;
            if (options.countryCode) body["country_code"] = options.countryCode;
            if (options.userAgent) body["user_agent"] = options.userAgent;
            if (options.asn) body["asn"] = options.asn;
            if (options.email) body["email"] = options.email;
            if (options.discordUserId) body["discord_user_id"] = options.discordUserId;
            if (options.discordUserUsername) body["discord_user_username"] = options.discordUserUsername;
            if (options.discordAccessToken) body["discord_access_token"] = options.discordAccessToken;
            if (options.discordRefreshToken) body["discord_refresh_token"] = options.discordRefreshToken;
            if (options.coupon) body["coupon"] = options.coupon;
            if (options.gateway) body["gateway"] = options.gateway;
            if (options.newsletter !== undefined) body["newsletter"] = options.newsletter;
            if (options.affiliate) body["affiliate"] = options.affiliate;
        }

        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/checkout`,
            body
        );
    }
}
