// src/app/actions/contact-actions.ts
'use server';
import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }).max(50, { message: 'Name must be less than 50 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }).max(500, { message: 'Message must be less than 500 characters.' }),
});

export type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  success: boolean;
} | null;


export async function submitContactForm(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const rawFormData = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  };

  const validatedFields = contactFormSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
      success: false,
    };
  }

  // Simulate sending email or saving to a database
  console.log('Contact form data received:', validatedFields.data);
  // TODO: Implement actual email sending logic or database interaction here.
  
  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate a potential error during submission (uncomment to test error handling)
  // if (Math.random() > 0.5) {
  //   return {
  //     message: 'An unexpected error occurred. Please try again later.',
  //     success: false,
  //   };
  // }

  return {
    message: 'Thank you for your message! We will get back to you soon.',
    success: true,
  };
}
