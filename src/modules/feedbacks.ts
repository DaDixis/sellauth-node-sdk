import { SellAuthClient } from '../client';

export class FeedbacksModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all feedbacks for a shop */
    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/feedbacks` 
        );
    }

    /** Retrieve a specific feedback */
    async get(shopId: number | string, feedbackId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/feedbacks/${feedbackId}` 
        );
    }

    /** Reply to a specific feedback */
    async reply(shopId: number | string, feedbackId: string, replyText: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/feedbacks/${feedbackId}/reply`,
            { "reply": replyText }
        );
    }

    /** Dispute a specific feedback */
    async dispute(shopId: number | string, feedbackId: string, reason: string) {
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/feedbacks/${feedbackId}/dispute`,
            { "reason": reason }
        );
    }
}
