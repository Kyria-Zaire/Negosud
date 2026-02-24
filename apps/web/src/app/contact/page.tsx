import { ContactForm } from './ContactForm';

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-stone-900 mb-2">Contact</h1>
      <p className="text-stone-600 mb-8">
        Une question sur nos vins ou une demande spécifique ? Envoyez-nous un message.
      </p>
      <ContactForm />
    </div>
  );
}
