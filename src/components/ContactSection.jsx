import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { HiLocationMarker, HiPhone, HiMail, HiCheckCircle } from "react-icons/hi";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/2 space-y-8">
          <SectionHeader
            tag="Contactez-nous"
            title={
              <>
                Prêt à lancer votre projet ?{" "}
                <span className="text-blue-400">Demandons un devis.</span>
              </>
            }
            light={false}
          />
          <p className="text-gray-600">
            Notre équipe d'experts est disponible pour répondre à toutes vos questions techniques et
            vous accompagner dans la réalisation de vos travaux.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-blue-50 rounded-full text-blue-400">
                <HiLocationMarker />
              </div>
              <p className="font-bold text-gray-700">Douala, Cameroun</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 bg-blue-50 rounded-full text-blue-400">
                <HiPhone />
              </div>
              <p className="font-bold text-gray-700">+237 612 345 678</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 bg-blue-50 rounded-full text-blue-400">
                <HiMail />
              </div>
              <p className="font-bold text-gray-700">contact@construkbuild.com</p>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 bg-gray-50 p-10 rounded-3xl">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
              <HiCheckCircle className="size-16 text-emerald-500" />
              <h3 className="text-2xl font-bold text-gray-900">Message envoyé !</h3>
              <p className="text-gray-600 max-w-sm">
                Merci <span className="font-semibold">{formData.name}</span>, notre équipe vous
                recontactera très rapidement au sujet de votre projet.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-4 px-6 py-3 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-blue-400 transition-colors cursor-pointer"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Nom complet"
                  className="w-full bg-white p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email"
                  className="w-full bg-white p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Sujet du projet"
                className="w-full bg-white p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Décrivez votre besoin..."
                rows="5"
                className="w-full bg-white p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="submit"
                className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-blue-400 transition-all shadow-lg shadow-gray-200 cursor-pointer"
              >
                Envoyer le message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;