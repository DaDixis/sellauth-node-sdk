import fetch, { RequestInit, Response } from 'node-fetch';
import * as Modules from './index';

export class SellAuthError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "SellAuthError";
    }
}

export class SellAuthClient {
    public apiKey: string;
    public baseUrl: string;

    public analytics: Modules.AnalyticsModule;
    public blacklist: Modules.BlacklistModule;
    public blogPosts: Modules.BlogPostsModule;
    public checkout: Modules.CheckoutModule;
    public coupons: Modules.CouponsModule;
    public cryptoWallet: Modules.CryptoWalletModule;
    public customFields: Modules.CustomFieldsModule;
    public customers: Modules.CustomersModule;
    public domains: Modules.DomainsModule;
    public feedbacks: Modules.FeedbacksModule;
    public groups: Modules.GroupsModule;
    public images: Modules.ImagesModule;
    public invoices: Modules.InvoicesModule;
    public notifications: Modules.NotificationsModule;
    public paymentMethods: Modules.PaymentMethodsModule;
    public products: Modules.ProductsModule;
    public shops: Modules.ShopsModule;
    public tickets: Modules.TicketsModule;

    constructor(apiKey: string, baseUrl: string = "https://api.sellauth.com") {
        if (!apiKey) {
            throw new Error("API key is required");
        }

        this.apiKey = apiKey;
        this.baseUrl = baseUrl.replace(/\/$/, "");

        this.analytics = new Modules.AnalyticsModule(this);
        this.blacklist = new Modules.BlacklistModule(this);
        this.blogPosts = new Modules.BlogPostsModule(this);
        this.checkout = new Modules.CheckoutModule(this);
        this.coupons = new Modules.CouponsModule(this);
        this.cryptoWallet = new Modules.CryptoWalletModule(this);
        this.customFields = new Modules.CustomFieldsModule(this);
        this.customers = new Modules.CustomersModule(this);
        this.domains = new Modules.DomainsModule(this);
        this.feedbacks = new Modules.FeedbacksModule(this);
        this.groups = new Modules.GroupsModule(this);
        this.images = new Modules.ImagesModule(this);
        this.invoices = new Modules.InvoicesModule(this);
        this.notifications = new Modules.NotificationsModule(this);
        this.paymentMethods = new Modules.PaymentMethodsModule(this);
        this.products = new Modules.ProductsModule(this);
        this.shops = new Modules.ShopsModule(this);
        this.tickets = new Modules.TicketsModule(this);
    }

    /**
     * Generic request method used by all modules.
     */
    async request(method: string, endpoint: string, data?: any, params?: Record<string, any>, isMultipart: boolean = false): Promise<any> {
        let url = `${this.baseUrl}${endpoint}`;

        if (params && Object.keys(params).length > 0) {
            const query = new URLSearchParams(params).toString();
            url += `?${query}`;
        }

        const headers: Record<string, string> = {
            "Authorization": `Bearer ${this.apiKey}`,
            "Accept": "application/json"
        };

        let body: any = undefined;

        if (method !== 'GET' && method !== 'HEAD') {
            if (isMultipart) {
                // When using FormData (node-fetch or native), do not set Content-Type manually;
                // the library handles the boundary.
                body = data; 
            } else {
                headers["Content-Type"] = "application/json";
                body = JSON.stringify(data || {});
            }
        }

        let response: Response;
        try {
            response = await fetch(url, {
                method: method.toUpperCase(),
                headers: headers,
                body: body,
                timeout: 30000
            } as RequestInit);
        } catch (e: any) {
            throw new SellAuthError(`Request error: ${e.message}`);
        }

        if (!response.ok) {
            let message = response.statusText;
            try {
                const errorData = await response.json() as any;
                message = errorData.message || message;
            } catch {
                message = await response.text();
            }
            throw new SellAuthError(`HTTP ${response.status}: ${message}`);
        }

        try {
            return await response.json();
        } catch {
            return await response.text();
        }
    }
}
