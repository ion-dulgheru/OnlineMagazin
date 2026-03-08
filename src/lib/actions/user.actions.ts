"use server";

import { isRedirectError } from "next/dist/client/components/redirect-error";
import { paymentMethodSchema, shippingAddressSchema, signInSchema, signUpSchema } from "../validators";
import { auth, signIn, signOut } from "../../auth";
import { hashSync } from "bcrypt-ts-edge";
import { prisma } from "../db";
import { ShippingAddress } from "@/types.ts";
import z, { formatError } from "zod";

export async function signInWithCredentials(
  prevState: unknown,
  formData: FormData
) {
  try {
    const user = signInSchema.parse({
      email: formData.get("email"),
      password: formData.get("password"),
    });
     const callbackUrl = (formData.get("callbackUrl") as string) || "/";
    
        await signIn("credentials", {
      ...user,
      redirectTo: callbackUrl 
    });


    return { success: true, message: "Sign-in successful" };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    
    console.error("Sign-in error:", error);
    return { success: false, message: "Invalid email or password" };
  }
}

export async function signOutUser() {
  await signOut({ redirectTo: "/" });
}

export async function signUpUser(prevState: unknown, formData: FormData) {
  try {
    // Parsează și validează datele
    const user = signUpSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    // Verifică dacă email-ul există deja
    const existingUser = await prisma.user.findUnique({
      where: { email: user.email },
    });

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists",
      };
    }

    // Criptează parola
    const hashedPassword = hashSync(user.password, 10);

    // Creează utilizatorul
    await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: hashedPassword,
      },
    });
     const callbackUrl = (formData.get("callbackUrl") as string) || "/";
    // Autentifică automat utilizatorul
    await signIn("credentials", {
      email: user.email,
      password: user.password,
      redirectTo: callbackUrl
    });

    return { success: true, message: "Registration successful" };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    console.error("Sign-up error:", error);

    // Verifică tipul erorii pentru mesaje mai clare
    if (error instanceof Error) {
      // Erori de validare Zod
      if (error.message.includes("password")) {
        return { success: false, message: "Passwords do not match" };
      }
      if (error.message.includes("email")) {
        return { success: false, message: "Invalid email format" };
      }
    }

    return { success: false, message: "Registration failed. Please try again." };
  }
}

export async function getUserById(userId: string) {
  const user = await prisma.user.findFirst({
    where: { id: userId },
  });
  if (!user) {
    throw new Error("User not found");
  }
  return user;

}
export async function updateUserAddress(data : ShippingAddress){
  try {
      const session = await auth();
      const curretUserId= await prisma.user.findFirst({
        where:{id:session?.user?.id }
      });
      if(!curretUserId){
        throw new Error("User not found");
      }
          const  addreess = shippingAddressSchema.parse(data);
          await  prisma.user.update({
            where:{ id: curretUserId.id },
            data:{ adreess: addreess
            }})
          return { success: true, message: "Address updated successfully" };
      } catch (error) {
         return { success: false, message: "Update address failed. Please try again." };
      }
  
}

export async function updateUserPaymentMethod(data : z.infer<typeof paymentMethodSchema>){ 
    try {
        const session = await auth();
      const curretUserId= await prisma.user.findFirst({
        where:{id:session?.user?.id }
      });
      if(!curretUserId){
        throw new Error("User not found");
      }
          const paymentMethod = paymentMethodSchema.parse(data);
          await  prisma.user.update({
            where:{ id: curretUserId.id },
            data:{ paymentMethod: paymentMethod.type
            }})
        return { success: true, message: "Payment method updated successfully" };
    } catch (error) {
        return { success: false, message: "Update payment method failed. Please try again." };}
}

export async function updateProfile(user: { name: string; email: string }) {
  try {
    const session = await auth();

    const currentUser = await prisma.user.findFirst({
      where: {
        id: session?.user.id,
      },
    });

    if (!currentUser) throw new Error('User not found');

    await prisma.user.update({
      where: {
        id: currentUser.id,
      },
      data: {
        name: user.name,
      },
    });

    return {
      success: true,
      message: 'User updated successfully',
    };
  } catch (error) {
    return { success: false, message: 'Update profile failed. Please try again.' };
  }
}