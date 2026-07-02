import InfoPageHeader from "@/components/layout/InfoPageHeader";
import ContactForm from "./ContactForm";

export const metadata = { title: "Contact Us | Sabna Gym" };

export default function ContactPage() {
  return (
    <div>
      <InfoPageHeader
        title="Contact Us"
        description="Questions about an order, a product, or need help choosing equipment? We're here to help."
      />
      <div className="container-x grid max-w-4xl gap-10 py-16 md:grid-cols-2">
        <section>
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Send Us a Message
          </h2>
          <div className="mt-4">
            <ContactForm />
          </div>
        </section>

        <section className="space-y-6 text-sm text-ink/70">
          <div>
            <h3 className="font-heading text-lg font-bold uppercase text-ink">
              Phone
            </h3>
            <p className="mt-2">01845 626150</p>
            <p>Mon–Fri, 9am–5:30pm</p>
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold uppercase text-ink">
              Email
            </h3>
            <p className="mt-2">office@sabnagym.com</p>
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold uppercase text-ink">
              Before You Contact Us
            </h3>
            <p className="mt-2">
              Check our{" "}
              <a href="/faq" className="text-brand-primary hover:underline">
                FAQ
              </a>{" "}
              — many common questions about delivery, returns and warranty
              are answered there instantly.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
