import { SellAuthClient } from '../client';
import FormData from 'form-data';
import fs from 'fs';

export class ImagesModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all images for a shop */
    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/images` 
        );
    }

    /** Upload a new image */
    async upload(shopId: number | string, imagePath: string) {
        const form = new FormData();
        form.append('image', fs.createReadStream(imagePath));

        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/images`,
            form,
            undefined,
            true // isMultipart
        );
    }

    /** Delete a specific image */
    async delete(shopId: number | string, imageId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/images/${imageId}` 
        );
    }
}
