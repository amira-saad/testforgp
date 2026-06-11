# SupportNest Demo Store Demo API Reference

This API reference is for demo and evaluation only. It describes the tool calls a support assistant can use during a live presentation. No real customer data is used.

Base URL:

```text
https://api.supportnest-demo.example/v1
```

Authentication:

```http
Authorization: Bearer DEMO_SUPPORT_TOKEN
```

## Error Format

```json
{
  "error": {
    "code": "not_found",
    "message": "Order was not found.",
    "request_id": "req_demo_8f12"
  }
}
```

Common error codes:

- `not_found`: Resource does not exist.
- `invalid_request`: Missing or invalid parameter.
- `policy_blocked`: Requested action is outside policy.
- `rate_limited`: Too many requests.
- `requires_human_review`: A human support lead must review.

## Get Order

Retrieves order status, shipment, customer-safe details, and return eligibility.

```http
GET /orders/{order_id}
```

Example request:

```http
GET /orders/SN-10482
```

Example response:

```json
{
  "order_id": "SN-10482",
  "status": "partially_shipped",
  "customer_name": "Maya Johnson",
  "customer_email": "maya.johnson@example.com",
  "placed_at": "2026-06-03T15:42:00Z",
  "shipping_method": "Standard",
  "ship_to": {
    "city": "Austin",
    "state": "TX",
    "postal_code": "78704",
    "country": "US"
  },
  "items": [
    {
      "sku": "SN-200",
      "name": "FocusNest Starter Bundle",
      "quantity": 1,
      "status": "shipped"
    },
    {
      "sku": "SN-160",
      "name": "GlowNest Webcam Light",
      "quantity": 1,
      "status": "processing"
    }
  ],
  "shipments": [
    {
      "tracking_number": "1ZDEMO10482001",
      "carrier": "UPS",
      "status": "in_transit",
      "estimated_delivery": "2026-06-13"
    }
  ],
  "return_eligible_until": "2026-07-13"
}
```

## Search Products

Searches demo catalog by keyword, SKU, color, or compatibility.

```http
GET /products/search?q={query}
```

Example:

```http
GET /products/search?q=17%20inch%20laptop
```

Example response:

```json
{
  "results": [
    {
      "sku": "SN-120",
      "name": "LiftNest Laptop Stand",
      "price": 48.0,
      "compatibility": "11 to 17 inch laptops up to 8.8 lb",
      "inventory_status": "in_stock"
    }
  ]
}
```

## Create Return Request

Creates a return request if the order is eligible.

```http
POST /returns
```

Request body:

```json
{
  "order_id": "SN-10481",
  "items": [
    {
      "sku": "SN-180",
      "quantity": 1,
      "reason": "Changed mind"
    }
  ]
}
```

Success response:

```json
{
  "return_id": "RET-50018",
  "status": "return_requested",
  "label_url": "https://supportnest-demo.example/returns/RET-50018/label",
  "label_fee": 5.95,
  "refund_estimate": 16.05,
  "instructions": "Pack the item with all accessories. Drop off within 14 days."
}
```

Policy-blocked response:

```json
{
  "error": {
    "code": "policy_blocked",
    "message": "The return window closed on 2026-05-28.",
    "request_id": "req_demo_9102"
  }
}
```

## Report Shipping Issue

Creates a shipping investigation for delayed, lost, or delivered-not-received packages.

```http
POST /shipments/{tracking_number}/issues
```

Request body:

```json
{
  "issue_type": "delivered_not_received",
  "customer_notes": "Customer checked porch, mailroom, and neighbors."
}
```

Example response:

```json
{
  "case_id": "SHIP-22091",
  "status": "opened",
  "next_step": "Carrier claim review",
  "expected_update_by": "2026-06-17"
}
```

## Request Warranty Review

Starts a warranty review for a potentially defective item.

```http
POST /warranty/reviews
```

Request body:

```json
{
  "order_id": "SN-10479",
  "sku": "SN-160",
  "issue": "Light flickers when connected directly to laptop.",
  "evidence_urls": [
    "https://supportnest-demo.example/uploads/demo-video-1"
  ]
}
```

Example response:

```json
{
  "review_id": "WAR-31007",
  "status": "approved",
  "resolution": "replacement",
  "replacement_order_id": "SN-R10479-1"
}
```

## Cancel Order

Cancels an order only if fulfillment has not started.

```http
POST /orders/{order_id}/cancel
```

Example response:

```json
{
  "order_id": "SN-10477",
  "status": "cancelled",
  "authorization_release_estimate": "1-5 business days"
}
```

If already processing:

```json
{
  "error": {
    "code": "policy_blocked",
    "message": "Order is already processing and cannot be guaranteed for cancellation.",
    "request_id": "req_demo_2451"
  }
}
```

## Escalation Rules for Tool Use

The assistant should escalate instead of taking action when:

- The order value is over $150 and the package is marked delivered but missing.
- The customer requests an exception outside written policy.
- There are repeated missing-package or damage claims.
- The customer reports a safety issue, injury, legal threat, chargeback, or fraud.
- The customer asks to change payment card details or share sensitive information.
