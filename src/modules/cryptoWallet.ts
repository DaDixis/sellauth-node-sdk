import { SellAuthClient } from '../client';

export class CryptoWalletModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve the crypto wallets payout history */
    async payouts(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/payouts` 
        );
    }

    /** Retrieve the current balances of the crypto wallets */
    async balances(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/payouts/balances` 
        );
    }

    /** Payout crypto from the wallet */
    async payout(shopId: number | string, currency: string, address: string, amount: number) {
        const body = {
            "currency": currency,
            "address": address,
            "amount": amount,
        };
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/payouts/payout`,
            body
        );
    }

    /** Retrieve the transaction history for the crypto wallets */
    async transactions(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/payouts/transactions` 
        );
    }
}
