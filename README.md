# SellAuth TS

**SellAuth TS** is a TypeScript/Node.js wrapper for the [SellAuth API](https://sellauth.com), allowing developers to manage shops, products, payments, customers, tickets, feedbacks, and more directly from your application.

## Features

- Full access to SellAuth API through TypeScript.
- Supports all modules including Shops, Products, Customers, Tickets, Feedbacks, Payments, Analytics, and more.
- Fully typed methods and clear API calls.
- Easy authentication using your API token.

## Installation

```bash
npm install DaDixis/sellauth-node-sdk
```

## Initialization

```typescript
import { SellAuthClient } from 'sellauth-node-sdk';

// Initialize the client with your API token
const client = new SellAuthClient("YOUR_API_KEY_HERE");
```

## Modules Overview

### Analytics
* `client.analytics.get(shopId)` 
* `client.analytics.graph(shopId)` 
* `client.analytics.topProducts(shopId)` 
* `client.analytics.topCustomers(shopId)` 

### Blacklist
* `client.blacklist.list(shopId)` 
* `client.blacklist.create(shopId, value, type, matchType, reason?)` 
* `client.blacklist.remove(shopId, blacklistId)` 

### Blog Posts
* `client.blogPosts.list(shopId, filters?)` 
* `client.blogPosts.create(shopId, title, content, options?)` 
* `client.blogPosts.update(shopId, postId, title, content, options?)` 
* `client.blogPosts.delete(shopId, postId)` 

### Checkout
* `client.checkout.create(shopId, cart, options?)` 

### Coupons
* `client.coupons.list(shopId)` 
* `client.coupons.create(shopId, code, global, discount, type, ...)` 
* `client.coupons.update(shopId, couponId, ...)` 
* `client.coupons.delete(shopId, couponId)` 

### Crypto Wallet
* `client.cryptoWallet.payouts(shopId)` 
* `client.cryptoWallet.payout(shopId, currency, address, amount)` 

### Customers
* `client.customers.list(shopId, filters?)` 
* `client.customers.editBalance(shopId, customerId, amount)` 

### Domains
* `client.domains.list(shopId)` 
* `client.domains.create(shopId, domain)` 
* `client.domains.delete(shopId, domainId)` 

### Feedbacks
* `client.feedbacks.list(shopId)` 
* `client.feedbacks.reply(shopId, feedbackId, replyText)` 
* `client.feedbacks.dispute(shopId, feedbackId, reason)` 

### Images
* `client.images.upload(shopId, filePath)` 
* `client.images.delete(shopId, imageId)` 

### Invoices
* `client.invoices.list(shopId)` 
* `client.invoices.create(shopId, ...)` 
* `client.invoices.refund(shopId, invoiceId)` 

### Notifications
* `client.notifications.getLatest(shopId)` 
* `client.notifications.send(shopId, message, ...)` 

### Payment Methods
* `client.paymentMethods.list(shopId)` 
* `client.paymentMethods.toggle(shopId, methodId)` 

### Products
* `client.products.list(shopId)` 
* `client.products.get(shopId, productId)` 
* `client.products.create(shopId, data)` 
* `client.products.update(shopId, productId, data)` 

### Shops
* `client.shops.list()` 
* `client.shops.create(name, subdomain, logoPath?)` 
* `client.shops.stats(shopId)` 

### Tickets
* `client.tickets.list(shopId, filters?)` 
* `client.tickets.create(shopId, customerId, subject)` 
* `client.tickets.sendMessage(shopId, ticketId, content)` 

## License

MIT License
