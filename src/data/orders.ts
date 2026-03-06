import { Order } from "@/types/order";

const products = [
  "Wireless Bluetooth Headphones",
  "USB-C Charging Cable",
  "Laptop Stand",
  "Mechanical Keyboard",
  "Ergonomic Mouse",
  "27\" 4K Monitor",
  "Webcam HD 1080p",
  "Desk Organizer",
  "LED Desk Lamp",
  "Phone Case",
  "Screen Protector",
  "Portable SSD 1TB",
  "HDMI Cable 6ft",
  "Wireless Charger",
  "Noise Cancelling Earbuds",
  "USB Hub 7-Port",
  "Tablet Stylus Pen",
  "Monitor Light Bar",
  "Cable Management Kit",
  "Laptop Sleeve 15\"",
];

const firstNames = [
  "James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael", "Linda",
  "David", "Elizabeth", "William", "Barbara", "Richard", "Susan", "Joseph", "Jessica",
  "Thomas", "Sarah", "Christopher", "Karen", "Daniel", "Lisa", "Matthew", "Nancy",
  "Anthony", "Betty", "Mark", "Margaret", "Donald", "Sandra", "Steven", "Ashley",
  "Andrew", "Dorothy", "Paul", "Kimberly", "Joshua", "Emily", "Kenneth", "Donna",
  "Kevin", "Michelle", "Brian", "Carol", "George", "Amanda", "Timothy", "Melissa",
  "Ronald", "Deborah",
];

const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
  "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson",
  "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson",
  "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker",
  "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores",
  "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell",
  "Carter", "Roberts",
];

const cities = [
  { city: "New York", state: "NY", zip: "10001" },
  { city: "Los Angeles", state: "CA", zip: "90001" },
  { city: "Chicago", state: "IL", zip: "60601" },
  { city: "Houston", state: "TX", zip: "77001" },
  { city: "Phoenix", state: "AZ", zip: "85001" },
  { city: "Philadelphia", state: "PA", zip: "19101" },
  { city: "San Antonio", state: "TX", zip: "78201" },
  { city: "San Diego", state: "CA", zip: "92101" },
  { city: "Dallas", state: "TX", zip: "75201" },
  { city: "Austin", state: "TX", zip: "73301" },
  { city: "Seattle", state: "WA", zip: "98101" },
  { city: "Denver", state: "CO", zip: "80201" },
  { city: "Boston", state: "MA", zip: "02101" },
  { city: "Portland", state: "OR", zip: "97201" },
  { city: "Miami", state: "FL", zip: "33101" },
];

const carriers = ["FedEx", "UPS", "USPS", "DHL"];
const streets = [
  "123 Main St", "456 Oak Ave", "789 Pine Rd", "321 Elm Blvd", "654 Maple Dr",
  "987 Cedar Ln", "147 Birch Way", "258 Walnut St", "369 Spruce Ave", "741 Ash Rd",
  "852 Willow Ct", "963 Poplar Dr", "159 Cherry Ln", "267 Hickory Blvd", "378 Sycamore Way",
];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateOrders(): Order[] {
  const rand = seededRandom(42);
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];
  const statuses = ["processing", "shipped", "delivered", "cancelled"] as const;

  return Array.from({ length: 50 }, (_, i) => {
    const firstName = pick(firstNames);
    const lastName = pick(lastNames);
    const loc = pick(cities);
    const status = statuses[Math.floor(rand() * 4)];
    const isVip = rand() < 0.25;
    const numItems = Math.floor(rand() * 4) + 1;
    const hasDiscount = rand() < 0.3;
    const isCreditCard = rand() < 0.6;

    const items = Array.from({ length: numItems }, (_, j) => {
      const unitPrice = Math.round((rand() * 200 + 10) * 100) / 100;
      return {
        id: `item-${i + 1}-${j + 1}`,
        name: pick(products),
        quantity: Math.floor(rand() * 3) + 1,
        unitPrice,
      };
    });

    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const discountRate = hasDiscount ? Math.round(rand() * 15 + 5) : 0;
    const discount = Math.round(subtotal * (discountRate / 100) * 100) / 100;
    const total = Math.round((subtotal - discount) * 100) / 100;

    const orderDate = new Date(2025, Math.floor(rand() * 12), Math.floor(rand() * 28) + 1);
    const estDelivery = new Date(orderDate);
    estDelivery.setDate(estDelivery.getDate() + Math.floor(rand() * 7) + 3);

    const hasTracking = status !== "processing" && status !== "cancelled";
    const trackingChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const trackingNumber = hasTracking
      ? Array.from({ length: 12 }, () => pick(trackingChars.split(""))).join("")
      : null;

    return {
      id: `ORD-${String(i + 1).padStart(4, "0")}`,
      customer: {
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
        phone: `(${Math.floor(rand() * 900 + 100)}) ${Math.floor(rand() * 900 + 100)}-${Math.floor(rand() * 9000 + 1000)}`,
        type: isVip ? "vip" : "regular",
      },
      status,
      items,
      shipping: {
        address: pick(streets),
        city: loc.city,
        state: loc.state,
        zipCode: loc.zip,
        country: "US",
        carrier: pick(carriers),
        trackingNumber,
        estimatedDelivery: estDelivery.toISOString().split("T")[0],
      },
      payment: isCreditCard
        ? { method: "credit_card", last4: String(Math.floor(rand() * 9000 + 1000)) }
        : { method: "bank_transfer", bankName: pick(["Chase", "Bank of America", "Wells Fargo", "Citibank", "Capital One"]) },
      subtotal: Math.round(subtotal * 100) / 100,
      discount,
      total,
      createdAt: orderDate.toISOString().split("T")[0],
    };
  });
}

export const orders: Order[] = generateOrders();

export function getOrderById(id: string): Order | undefined {
  return orders.find((order) => order.id === id);
}
