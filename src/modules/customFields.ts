import { SellAuthClient } from '../client';

export class CustomFieldsModule {
    constructor(private client: SellAuthClient) {}

    /** Retrieve all custom fields */
    async list(shopId: number | string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/custom-fields` 
        );
    }

    /** Create a new custom field */
    async create(
        shopId: number | string,
        name: string,
        type: string,
        options?: {
            placeholder?: string;
            hint?: string;
            options?: string;
            default?: string;
            regex?: string;
            isRequired?: boolean;
        }
    ) {
        const body: any = {
            "name": name,
            "type": type,
        };

        if (options) {
            if (options.placeholder) body["placeholder"] = options.placeholder;
            if (options.hint) body["hint"] = options.hint;
            if (options.options) body["options"] = options.options;
            if (options.default) body["default"] = options.default;
            if (options.regex) body["regex"] = options.regex;
            if (options.isRequired !== undefined) body["is_required"] = options.isRequired;
        }

        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/custom-fields`,
            body
        );
    }

    /** Update an existing custom field */
    async update(
        shopId: number | string,
        customFieldId: string,
        name: string,
        type: string,
        options?: {
            placeholder?: string;
            hint?: string;
            options?: string;
            default?: string;
            regex?: string;
            isRequired?: boolean;
        }
    ) {
        const body: any = {
            "name": name,
            "type": type,
        };

        if (options) {
            if (options.placeholder) body["placeholder"] = options.placeholder;
            if (options.hint) body["hint"] = options.hint;
            if (options.options) body["options"] = options.options;
            if (options.default) body["default"] = options.default;
            if (options.regex) body["regex"] = options.regex;
            if (options.isRequired !== undefined) body["is_required"] = options.isRequired;
        }

        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/custom-fields/${customFieldId}`,
            body
        );
    }

    /** Delete a custom field */
    async delete(shopId: number | string, customFieldId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/custom-fields/${customFieldId}` 
        );
    }
}
