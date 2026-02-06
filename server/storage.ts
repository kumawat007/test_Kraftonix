import { type User, type InsertUser, type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const seedData: InsertProduct[] = [
      {
        name: "Racer X Pro 5\"",
        description: "Competition-grade 5\" racing drone with F7 flight controller, 2306 motors, and carbon fiber frame. Reaches 120mph+ with buttery smooth freestyle capability.",
        price: 349.99,
        category: "Racing Drones",
        image: "/images/drone-racer-x.png",
        inStock: true,
        rating: 4.9,
        badge: "Best Seller",
      },
      {
        name: "Phantom FPV Freestyle",
        description: "Ultra-durable freestyle drone built for crashes. DJI O3 Air Unit compatible, 2207 motors, and reinforced 6mm arms for aggressive flying.",
        price: 279.99,
        category: "Racing Drones",
        image: "/images/drone-phantom.png",
        inStock: true,
        rating: 4.7,
        badge: "New",
      },
      {
        name: "Precision Gear Set V2",
        description: "High-tolerance 3D printed gear set in engineering-grade Nylon PA12. Includes spur, pinion, and bevel gears for custom RC transmissions.",
        price: 24.99,
        category: "3D Printed Gears",
        image: "/images/gears-precision.png",
        inStock: true,
        rating: 4.6,
        badge: null,
      },
      {
        name: "Custom Drone Frame Kit",
        description: "Lightweight 3D printed drone frame in carbon-fiber infused PETG. Designed for 3\" micro builds with integrated camera mount and VTX bay.",
        price: 39.99,
        category: "3D Printed Gears",
        image: "/images/frame-custom.png",
        inStock: true,
        rating: 4.8,
        badge: "Popular",
      },
      {
        name: "NanoBoard Pro MCU",
        description: "ATmega328P-based microcontroller with built-in USB-C, 14 digital I/O pins, 6 analog inputs. Perfect for RC sensor integration and telemetry.",
        price: 14.99,
        category: "Micro Controllers",
        image: "/images/micro-controller.png",
        inStock: true,
        rating: 4.5,
        badge: null,
      },
      {
        name: "ESP32 Sensor Hub Kit",
        description: "Complete ESP32 development kit with WiFi/BLE, gyroscope, barometer, GPS module, and OLED display. Ideal for autonomous drone navigation.",
        price: 44.99,
        category: "Micro Controllers",
        image: "/images/esp32-kit.png",
        inStock: true,
        rating: 4.8,
        badge: "Hot",
      },
      {
        name: "Desert Buggy 1/8 Kit",
        description: "Complete 1/8 scale off-road RC buggy kit with brushless 3674 motor, 120A ESC, metal gear servo, and 2.4GHz radio system. Ready to assemble.",
        price: 189.99,
        category: "RC Kits",
        image: "/images/rc-buggy-kit.png",
        inStock: true,
        rating: 4.4,
        badge: null,
      },
      {
        name: "Drift Pro 1/10 RTR",
        description: "Ready-to-run 1/10 scale drift car with RWD conversion, adjustable suspension, and high-torque brushless system. Includes 2S LiPo and charger.",
        price: 159.99,
        category: "RC Kits",
        image: "/images/rc-drift-pro.png",
        inStock: true,
        rating: 4.7,
        badge: "Best Value",
      },
    ];

    seedData.forEach((p) => {
      const id = randomUUID();
      const product: Product = {
        id,
        name: p.name,
        description: p.description,
        price: p.price,
        category: p.category,
        image: p.image,
        inStock: p.inStock ?? true,
        rating: p.rating ?? 4.5,
        badge: p.badge ?? null,
      };
      this.products.set(id, product);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (p) => p.category === category,
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      id,
      name: insertProduct.name,
      description: insertProduct.description,
      price: insertProduct.price,
      category: insertProduct.category,
      image: insertProduct.image,
      inStock: insertProduct.inStock ?? true,
      rating: insertProduct.rating ?? 4.5,
      badge: insertProduct.badge ?? null,
    };
    this.products.set(id, product);
    return product;
  }
}

export const storage = new MemStorage();
