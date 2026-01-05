import { SellAuthClient } from '../client';

export class GroupsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all groups for a shop */
    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/groups` 
        );
    }

    /** Create a new group */
    async create(
        shopId: number | string,
        name: string,
        visibility: string,
        products: string[],
        imageId?: string,
        badgeColor?: string,
        badgeText?: string
    ) {
        const data = {
            "name": name,
            "visibility": visibility,
            "products": products,
            "image_id": imageId,
            "badge_color": badgeColor,
            "badge_text": badgeText,
        };
        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/groups`,
            data
        );
    }

    /** Retrieve a specific group */
    async get(shopId: number | string, groupId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/groups/${groupId}` 
        );
    }

    /** Update a specific group */
    async update(
        shopId: number | string,
        groupId: string,
        name: string,
        visibility: string,
        products: string[],
        imageId?: string,
        badgeColor?: string,
        badgeText?: string
    ) {
        const data = {
            "name": name,
            "visibility": visibility,
            "products": products,
            "image_id": imageId,
            "badge_color": badgeColor,
            "badge_text": badgeText,
        };
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/groups/${groupId}/update`,
            data
        );
    }

    /** Delete a specific group */
    async delete(shopId: number | string, groupId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/groups/${groupId}` 
        );
    }
}
