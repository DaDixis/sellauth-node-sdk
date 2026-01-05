import { SellAuthClient } from '../client';
import FormData from 'form-data';
import fs from 'fs';

export class ShopsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all shops. */
    async list() {
        return this.client.request(
            "GET",
            "/v1/shops"
        );
    }

    /** Create a new shop. Logo is optional (file path). */
    async create(name: string, subdomain: string, logo?: string) {
        if (logo) {
            const form = new FormData();
            form.append('name', name);
            form.append('subdomain', subdomain);
            form.append('logo', fs.createReadStream(logo));

            return this.client.request(
                "POST",
                "/v1/shops/create",
                form,
                undefined,
                true
            );
        } else {
            const data = { "name": name, "subdomain": subdomain };
            return this.client.request(
                "POST",
                "/v1/shops/create",
                data
            );
        }
    }

    /** Retrieve a specific shop. */
    async get(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}` 
        );
    }

    /** Update a specific shop. Pass any allowed parameters as args. */
    async update(shopId: number | string, args: Record<string, any>) {
        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/update`,
            args
        );
    }

    /** Delete a specific shop. */
    async delete(shopId: number | string, name: string, password: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}`,
            { "name": name, "password": password }
        );
    }

    /** Retrieve shop statistics. */
    async stats(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/stats` 
        );
    }
}
