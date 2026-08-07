import type { Order } from "@/lib/cart";

const tee = "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80";
const hoodie = "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80";
const sweat = "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80";
const pant = "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=800&q=80";

export const MOCK_PAST_ORDERS: Order[] = [
  {
    id: "AW-89241",
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000, // 2 days ago
    subtotal: 185,
    shipping: 0,
    total: 185,
    status: "shipped",
    paymentMethod: "bank",
    paymentNote: "Bank Transfer Verified · Arab Islamic Bank Ref #AIB-9921",
    address: {
      name: "Ahmad Nassar",
      phone: "+966 50 123 4567",
      email: "ahmad.m.nassarr@gmail.com",
      street: "King Fahd Road, Suite 402",
      city: "Riyadh",
      country: "Saudi Arabia",
      zip: "11564",
    },
    items: [
      {
        id: "past-item-1",
        productId: "core-tee-carbon",
        name: "Essential Tee / Carbon (V.01)",
        image: tee,
        price: 65,
        size: "L",
        quantity: 1,
      },
      {
        id: "past-item-2",
        productId: "sculpt-hoodie-ash",
        name: "Sculpt Hoodie / Ash (V.02)",
        image: hoodie,
        price: 120,
        size: "L",
        quantity: 1,
      },
    ],
    tracking: {
      carrier: "DHL Express Luxury",
      number: "DHL-98240182-SA",
      url: "https://www.dhl.com",
      eta: Date.now() + 2 * 24 * 60 * 60 * 1000, // In 2 days
      updates: [
        {
          at: Date.now() - 2 * 24 * 60 * 60 * 1000,
          label: "Order Placed & Quality Audit Approved",
          location: "AimoWear Atelier Studio, Amman",
        },
        {
          at: Date.now() - 1.5 * 24 * 60 * 60 * 1000,
          label: "Hand-Crafted Packaging & Wax Sealed",
          location: "AimoWear Logistics Center",
        },
        {
          at: Date.now() - 1 * 24 * 60 * 60 * 1000,
          label: "Dispatched via DHL Express Air Cargo",
          location: "Queen Alia International Airport Hub",
        },
        {
          at: Date.now() - 0.4 * 24 * 60 * 60 * 1000,
          label: "Arrived at Riyadh Central Distribution Hub",
          location: "Riyadh, Saudi Arabia",
        },
      ],
    },
  },
  {
    id: "AW-76103",
    createdAt: Date.now() - 14 * 24 * 60 * 60 * 1000, // 14 days ago
    subtotal: 210,
    shipping: 15,
    total: 225,
    status: "delivered",
    paymentMethod: "cod",
    paymentNote: "Paid via Cash on Delivery",
    address: {
      name: "Ahmad Nassar",
      phone: "+966 50 123 4567",
      email: "ahmad.m.nassarr@gmail.com",
      street: "King Fahd Road, Suite 402",
      city: "Riyadh",
      country: "Saudi Arabia",
      zip: "11564",
    },
    items: [
      {
        id: "past-item-3",
        productId: "architect-overcoat",
        name: "Architect Sweatshirt / Charcoal (V.03)",
        image: sweat,
        price: 110,
        size: "XL",
        quantity: 1,
      },
      {
        id: "past-item-4",
        productId: "modular-pants",
        name: "Modular Cargo Pants / Midnight (V.04)",
        image: pant,
        price: 100,
        size: "L",
        quantity: 1,
      },
    ],
    tracking: {
      carrier: "FedEx Priority Courier",
      number: "FDX-10928374-LUX",
      url: "https://www.fedex.com",
      eta: Date.now() - 11 * 24 * 60 * 60 * 1000,
      updates: [
        {
          at: Date.now() - 14 * 24 * 60 * 60 * 1000,
          label: "Order Verified",
          location: "AimoWear Studio",
        },
        {
          at: Date.now() - 12 * 24 * 60 * 60 * 1000,
          label: "Out for Courier Delivery",
          location: "Riyadh Zone 4",
        },
        {
          at: Date.now() - 11 * 24 * 60 * 60 * 1000,
          label: "Delivered & Signed by Recipient",
          location: "Riyadh Residence",
        },
      ],
    },
  },
  {
    id: "AW-65022",
    createdAt: Date.now() - 45 * 24 * 60 * 60 * 1000, // 45 days ago
    subtotal: 130,
    shipping: 0,
    total: 130,
    status: "delivered",
    paymentMethod: "bank",
    paymentNote: "Bank Transfer Verified Ref #AIB-4410",
    address: {
      name: "Ahmad Nassar",
      phone: "+966 50 123 4567",
      email: "ahmad.m.nassarr@gmail.com",
      street: "King Fahd Road, Suite 402",
      city: "Riyadh",
      country: "Saudi Arabia",
      zip: "11564",
    },
    items: [
      {
        id: "past-item-5",
        productId: "core-tee-carbon",
        name: "Essential Tee / Carbon (V.01)",
        image: tee,
        price: 65,
        size: "M",
        quantity: 2,
      },
    ],
    tracking: {
      carrier: "DHL Express",
      number: "DHL-55410922-SA",
      url: "https://www.dhl.com",
      eta: Date.now() - 42 * 24 * 60 * 60 * 1000,
      updates: [
        {
          at: Date.now() - 45 * 24 * 60 * 60 * 1000,
          label: "Order Placed",
          location: "AimoWear Atelier",
        },
        {
          at: Date.now() - 42 * 24 * 60 * 60 * 1000,
          label: "Delivered to Doorstep",
          location: "Riyadh Residence",
        },
      ],
    },
  },
];
