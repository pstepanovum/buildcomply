// @/src/data/pricingData.ts

const PricingList = {
  "PricingData": [
    {
      "id": 1,
      "featured": false,
      "title": "Basic",
      "desc": "Perfect for small contractors with minimal permit needs and straightforward projects.",
      "priceMonthly": "99.00",
      "priceYearly": "990.00",
      "save": "15%",
      "priceList": [
        {
          "name": "Up to 5 permit applications per month"
        },
        {
          "name": "Basic document preparation"
        },
        {
          "name": "Status tracking dashboard"
        },
        {
          "name": "Email notifications"
        }
      ]
    },
    {
      "id": 2,
      "featured": true,
      "title": "Professional",
      "desc": "Ideal for growing builders and contractors managing multiple projects across Miami.",
      "priceMonthly": "249.00",
      "priceYearly": "2490.00",
      "save": "20%",
      "priceList": [
        {
          "name": "Up to 20 permit applications per month"
        },
        {
          "name": "AI-powered form completion"
        },
        {
          "name": "Compliance pre-check"
        },
        {
          "name": "Priority support"
        }
      ]
    },
    {
      "id": 3,
      "featured": false,
      "title": "Enterprise",
      "desc": "Comprehensive solution for large development companies with high-volume permit needs.",
      "priceMonthly": "499.00",
      "priceYearly": "4990.00",
      "save": "25%",
      "priceList": [
        {
          "name": "Unlimited permit applications"
        },
        {
          "name": "Dedicated permit specialist"
        },
        {
          "name": "Custom workflow integration"
        },
        {
          "name": "Advanced analytics dashboard"
        }
      ]
    }
  ]
};

export default PricingList;