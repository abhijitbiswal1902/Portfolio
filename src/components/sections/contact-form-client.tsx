'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm, type ContactFormState } from '@/app/actions/contact-actions';
import { Send, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-primary/40 transition-shadow">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
      {pending ? 'Sending...' : 'Send Message'}
    </Button>
  );
}

export default function ContactFormClient() {
  const initialState: ContactFormState = null;
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state) {
      if (state.success) {
        toast({
          title: 'Message Sent!',
          description: state.message,
          variant: 'default',
        });
        formRef.current?.reset();
      } else if (state.message && !state.errors) {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl bg-card border-border/70">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl md:text-4xl text-primary">Contact Abhijit</CardTitle>
        <CardDescription className="text-muted-foreground text-lg">
          Have a project in mind or just want to say hi? Fill out the form below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-card-foreground/80">Your Name</Label>
            <Input id="name" name="name" placeholder="Eg. Shah Rukh Khan" required className="bg-input border-border/50 focus:border-primary focus:ring-primary" />
            {state?.errors?.name && <p className="text-sm text-destructive mt-1">{state.errors.name[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-card-foreground/80">Your Email</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" required className="bg-input border-border/50 focus:border-primary focus:ring-primary" />
            {state?.errors?.email && <p className="text-sm text-destructive mt-1">{state.errors.email[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" className="text-card-foreground/80">Your Message</Label>
            <Textarea id="message" name="message" placeholder="Tell me about your idea or inquiry..." rows={5} required className="bg-input border-border/50 focus:border-primary focus:ring-primary" />
            {state?.errors?.message && <p className="text-sm text-destructive mt-1">{state.errors.message[0]}</p>}
          </div>
          <div className="flex justify-center md:justify-start">
            <SubmitButton />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
