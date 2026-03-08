import { ImageDown } from 'lucide-react';
import {email, z} from 'zod';
import { ca } from 'zod/locales';
import { PAYMENT_METHODS } from './constants';

const currency = z.string().refine((value) => /^\d+(\.\d{2})?$/, 'Price must be a valid currency format (e.g., 19.99)');



export const insertProductSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters long').max(100),
    slug: z.string().min(3).max(100),
    category: z.string().min(3).max(50),
    brand: z.string().min(2).max(50),
    stock: z.coerce.number(),
    description: z.string().min(10).max(1000),
    price: z.number().min(0),
    images:z.array(z.string()).min(1, 'At least one image URL is required'),
    isFeatured: z.boolean(),
    banner: z.string().nullable(),
});

export const signInSchema = z.object({

   email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),

});

export const signUpSchema = z.object({
name: z.string().min(3, 'Name must be at least 3 characters long').max(100),

   email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
    confirmPassword: z.string().min(6, 'Password must be at least 6 characters long'),     

}).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
});


export const cartItemSchema = z.object({
    productId: z.string().min(1, 'Product ID is required'),
    name: z.string().min(1, 'Name is required'),
    slug: z.string().min(1, 'Slug is required'),
    qty:  z.number().int().min(1, 'Quantity must be at least 1'),
    image : z.string().min(1, 'Image URL is required'),
    price  : currency
});

export const insertCartSchema = z.object({  
  items: z.array(cartItemSchema).min(1, 'Cart must have at least one item'),
  itemsPrice: currency,
  totalPrice: currency,
  shippingPrice: currency,
  taxPrice: currency,
  sessionCartId: z.string().min(1, 'Session Cart ID is required'),
  userId: z.string().optional().nullable(),
});

export const shippingAddressSchema = z.object({
    fullName: z.string().min(3, 'Full name must be at least 3 characters long').max(100),
    streetAddress: z.string().min(5, 'Address must be at least 5 characters long').max(200),
    city: z.string().min(2, 'City must be at least 2 characters long').max(100),
    postalCode: z.string().min(2, 'Postal code must be at least 2 characters long').max(20),
    country: z.string().min(2, 'Country must be at least 2 characters long').max(100),   
    lat: z.number().optional(),
    lng: z.number().optional(),
}); 

export const paymentMethodSchema = z.object({
    type: z.string().min(1, 'Payment method type is required'),
}).refine((data) => PAYMENT_METHODS.includes(data.type), {
    path: ['type'],
    message: 'Invalid payment method',
});

export const insertOrderSchema = z.object({
  userId: z.string().min(1, 'User is required'),
  itemsPrice: currency,
  shippingPrice: currency,
  taxPrice: currency,
  totalPrice: currency,
  paymentMethod: z.string().refine((data) => PAYMENT_METHODS.includes(data), {
    message: 'Invalid payment method',
  }),
  shippingAddress: shippingAddressSchema,
});


export const insertOrderItemSchema = z.object({
  productId: z.string(),
  slug: z.string(),
  image: z.string(),
  name: z.string(),
  price: currency,
  qty: z.number(),
});
export const updateProfileSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().min(3, 'Email must be at least 3 characters'),
});