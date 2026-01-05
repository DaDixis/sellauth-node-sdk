import { SellAuthClient } from '../client';

export class BlogPostsModule {
    constructor(private client: SellAuthClient) {}

    /**
     * Get blog posts with optional filters and pagination.
     * GET /v1/shops/{shop_id}/blog-posts
     */
    async list(
        shopId: number | string,
        options?: {
            page?: number;
            perPage?: number;
            orderColumn?: string;
            orderDirection?: string;
            title?: string;
        }
    ) {
        const data: any = {};
        if (options?.page !== undefined) data["page"] = options.page;
        if (options?.perPage !== undefined) data["perPage"] = options.perPage;
        if (options?.orderColumn !== undefined) data["orderColumn"] = options.orderColumn;
        if (options?.orderDirection !== undefined) data["orderDirection"] = options.orderDirection;
        if (options?.title !== undefined) data["title"] = options.title;

        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/blog-posts`,
            undefined,
            data
        );
    }

    /** Retrieve a specific blog post */
    async get(shopId: number | string, blogPostId: string) {
        return this.client.request(
            "GET",
            `/v1/shops/${shopId}/blog-posts/${blogPostId}` 
        );
    }

    /** Create a new blog post */
    async create(
        shopId: number | string,
        title: string,
        content: string,
        options?: {
            path?: string;
            summary?: string;
            imageId?: string;
            metaTitle?: string;
            metaDescription?: string;
        }
    ) {
        const body: any = {
            "title": title,
            "content": content,
        };

        if (options?.path) body["path"] = options.path;
        if (options?.summary) body["summary"] = options.summary;
        if (options?.imageId) body["image_id"] = options.imageId;
        if (options?.metaTitle) body["meta_title"] = options.metaTitle;
        if (options?.metaDescription) body["meta_description"] = options.metaDescription;

        return this.client.request(
            "POST",
            `/v1/shops/${shopId}/blog-posts`,
            body
        );
    }

    /** Update a blog post */
    async update(
        shopId: number | string,
        blogPostId: string,
        title: string,
        content: string,
        options?: {
            path?: string;
            summary?: string;
            imageId?: string;
            metaTitle?: string;
            metaDescription?: string;
        }
    ) {
        const body: any = {
            "id": blogPostId,
            "title": title,
            "content": content,
        };

        if (options?.path) body["path"] = options.path;
        if (options?.summary) body["summary"] = options.summary;
        if (options?.imageId) body["image_id"] = options.imageId;
        if (options?.metaTitle) body["meta_title"] = options.metaTitle;
        if (options?.metaDescription) body["meta_description"] = options.metaDescription;

        return this.client.request(
            "PUT",
            `/v1/shops/${shopId}/blog-posts/${blogPostId}`,
            body
        );
    }

    /** Delete a blog post */
    async delete(shopId: number | string, blogPostId: string) {
        return this.client.request(
            "DELETE",
            `/v1/shops/${shopId}/blog-posts/${blogPostId}` 
        );
    }
}
