import { 
  type Service, 
  type InsertService, 
  type Booking, 
  type InsertBooking 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Services
  getService(id: string): Promise<Service | undefined>;
  getAllServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  
  // Bookings
  getBooking(id: string): Promise<Booking | undefined>;
  getAllBookings(): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;
  getBookingsByDate(date: Date): Promise<Booking[]>;
}

export class MemStorage implements IStorage {
  private services: Map<string, Service>;
  private bookings: Map<string, Booking>;

  constructor() {
    this.services = new Map();
    this.bookings = new Map();
    this.seedServices();
  }

  private seedServices() {
    const dummyServices: InsertService[] = [
      {
        name: "Classic Manicure",
        description: "Traditional nail care with cuticle treatment, shaping, and polish application",
        duration: 45,
        price: 3500,
        category: "manicure",
        image: "classic-manicure",
      },
      {
        name: "French Manicure",
        description: "Timeless elegance with natural pink base and white tips for a sophisticated look",
        duration: 60,
        price: 4500,
        category: "manicure",
        image: "french-manicure",
      },
      {
        name: "Gel Nail Art",
        description: "Long-lasting gel polish with custom artistic designs and embellishments",
        duration: 90,
        price: 7500,
        category: "nail-art",
        image: "gel-nail-art",
      },
      {
        name: "Luxury Pedicure",
        description: "Complete foot care with exfoliation, massage, and premium polish application",
        duration: 75,
        price: 6500,
        category: "pedicure",
        image: "luxury-pedicure",
      },
      {
        name: "Ombré Nails",
        description: "Gradient color transition from soft pink to champagne gold for modern elegance",
        duration: 75,
        price: 6500,
        category: "nail-art",
        image: "ombre-nails",
      },
      {
        name: "Chrome Finish",
        description: "Mirror-like metallic finish with rose gold chrome for a futuristic look",
        duration: 60,
        price: 5500,
        category: "nail-art",
        image: "chrome-finish",
      },
      {
        name: "Ultimate Spa Experience",
        description: "Luxury Manicure & Pedicure, Hand & Foot Massage, Aromatherapy Treatment, Complimentary Champagne, Paraffin Wax Treatment",
        duration: 180,
        price: 18500,
        category: "signature",
        image: "ultimate-spa",
      },
      {
        name: "Bridal Beauty Package",
        description: "Trial Session Included, Premium Gel Manicure, Luxury Pedicure, Custom Nail Art Design, Touch-up Kit Provided",
        duration: 150,
        price: 15500,
        category: "signature",
        image: "bridal-package",
      },
      {
        name: "Crystal Artistry",
        description: "Gel Base Application, Hand-Applied Crystals, Custom Design Consultation, Premium Top Coat, Extended Wear Guarantee",
        duration: 120,
        price: 12500,
        category: "signature",
        image: "crystal-artistry",
      },
    ];

    dummyServices.forEach((service) => {
      const id = randomUUID();
      this.services.set(id, { ...service, id });
    });
  }

  // Services
  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async getAllServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = { ...insertService, id };
    this.services.set(id, service);
    return service;
  }

  // Bookings
  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getAllBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = {
      ...insertBooking,
      id,
      status: "confirmed",
      createdAt: new Date(),
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBookingStatus(
    id: string,
    status: string
  ): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;

    const updatedBooking = { ...booking, status };
    this.bookings.set(id, updatedBooking);
    return updatedBooking;
  }

  async getBookingsByDate(date: Date): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter((booking) => {
      const bookingDate = new Date(booking.appointmentDate);
      return (
        bookingDate.getFullYear() === date.getFullYear() &&
        bookingDate.getMonth() === date.getMonth() &&
        bookingDate.getDate() === date.getDate()
      );
    });
  }
}

export const storage = new MemStorage();
