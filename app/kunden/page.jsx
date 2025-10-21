import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
    title: 'Kundenwebseite Beispiel',
    description: 'Beispiel einer Kundenwebseite mit allen wichtigen Elementen'
};

export default function KundenPage() {
    return (
        <div className="flex flex-col gap-0 -mx-6 sm:-mx-12">
            <section className="px-6 py-16 sm:px-12 bg-gradient-to-br from-blue-800 to-blue-900">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left md:justify-between">
                        <div className="flex-1">
                            <h1 className="mb-4">Willkommen bei Ihrem Unternehmen</h1>
                            <p className="text-xl text-gray-200">
                                Professionelle Lösungen für Ihr Business
                            </p>
                        </div>
                        <div className="w-32 h-32 flex items-center justify-center bg-white rounded-lg">
                            <span className="text-4xl font-bold text-blue-900">LOGO</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 sm:px-12 bg-gradient-to-r from-primary to-secondary">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="mb-6 text-5xl font-bold text-white">
                        Ihre Vision. Unsere Expertise.
                    </h2>
                    <p className="text-2xl text-white/90 max-w-3xl mx-auto">
                        Wir entwickeln maßgeschneiderte Lösungen, die Ihr Unternehmen voranbringen
                    </p>
                </div>
            </section>

            <section className="px-6 py-20 sm:px-12 bg-blue-900">
                <div className="max-w-5xl mx-auto">
                    <h2 className="mb-12 text-center">Unsere Services</h2>
                    <div className="grid gap-8 md:grid-cols-3">
                        <ServiceCard
                            title="Webentwicklung"
                            description="Moderne, responsive Websites die begeistern und konvertieren"
                            icon="🌐"
                        />
                        <ServiceCard
                            title="Design"
                            description="Kreative Designs die Ihre Marke perfekt repräsentieren"
                            icon="🎨"
                        />
                        <ServiceCard
                            title="Beratung"
                            description="Strategische Beratung für Ihren digitalen Erfolg"
                            icon="💡"
                        />
                        <ServiceCard
                            title="E-Commerce"
                            description="Leistungsstarke Online-Shops für maximalen Umsatz"
                            icon="🛒"
                        />
                        <ServiceCard
                            title="Marketing"
                            description="Digitales Marketing das Ihre Zielgruppe erreicht"
                            icon="📱"
                        />
                        <ServiceCard
                            title="Support"
                            description="Zuverlässiger Support und Wartung für Ihre Projekte"
                            icon="🔧"
                        />
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 sm:px-12 bg-gradient-to-r from-primary to-secondary">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="mb-6 text-white">Bereit durchzustarten?</h2>
                    <p className="mb-8 text-xl text-white/90">
                        Lassen Sie uns gemeinsam Ihr nächstes Projekt verwirklichen
                    </p>
                    <Link href="#kontakt" className="btn btn-lg bg-white text-blue-900 hover:bg-white/90">
                        Jetzt Kontakt aufnehmen
                    </Link>
                </div>
            </section>

            <section id="kontakt" className="px-6 py-20 sm:px-12 bg-blue-900">
                <div className="max-w-3xl mx-auto">
                    <h2 className="mb-12 text-center">Kontaktieren Sie uns</h2>
                    <form className="flex flex-col gap-6" action="/api/contact" method="POST">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label htmlFor="name" className="block mb-2 text-sm font-medium">
                                    Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="input w-full"
                                    placeholder="Ihr Name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium">
                                    E-Mail *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="input w-full"
                                    placeholder="ihre@email.de"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="company" className="block mb-2 text-sm font-medium">
                                Unternehmen
                            </label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                className="input w-full"
                                placeholder="Ihr Unternehmen"
                            />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block mb-2 text-sm font-medium">
                                Telefon
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                className="input w-full"
                                placeholder="+49 123 456789"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block mb-2 text-sm font-medium">
                                Nachricht *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows="6"
                                className="input w-full resize-y"
                                placeholder="Beschreiben Sie Ihr Projekt..."
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-lg">
                            Nachricht senden
                        </button>
                    </form>
                </div>
            </section>

            <footer className="px-6 py-16 sm:px-12 bg-blue-950">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col gap-8 md:flex-row md:justify-between md:items-start">
                        <div className="flex-1">
                            <div className="w-24 h-24 flex items-center justify-center bg-white rounded-lg mb-4">
                                <span className="text-2xl font-bold text-blue-900">LOGO</span>
                            </div>
                            <p className="text-gray-300">
                                Ihr Partner für digitale Exzellenz
                            </p>
                        </div>
                        
                        <div className="flex-1">
                            <h3 className="mb-4">Kontakt</h3>
                            <address className="not-italic text-gray-300 space-y-2">
                                <p>Musterstraße 123</p>
                                <p>12345 Musterstadt</p>
                                <p>Deutschland</p>
                                <p className="mt-4">
                                    <a href="tel:+491234567890" className="hover:text-primary">
                                        +49 123 456 7890
                                    </a>
                                </p>
                                <p>
                                    <a href="mailto:info@example.de" className="hover:text-primary">
                                        info@example.de
                                    </a>
                                </p>
                            </address>
                        </div>
                        
                        <div className="flex-1">
                            <h3 className="mb-4">Rechtliches</h3>
                            <ul className="space-y-2 text-gray-300">
                                <li>
                                    <Link href="/impressum" className="hover:text-primary">
                                        Impressum
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/datenschutz" className="hover:text-primary">
                                        Datenschutzerklärung
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/agb" className="hover:text-primary">
                                        AGB
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
                        <p>&copy; {new Date().getFullYear()} Ihr Unternehmen. Alle Rechte vorbehalten.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function ServiceCard({ title, description, icon }) {
    return (
        <div className="p-8 rounded-lg bg-blue-800/50 backdrop-blur-sm border border-blue-700/50 hover:border-primary/50 transition-all">
            <div className="text-5xl mb-4">{icon}</div>
            <h3 className="mb-3">{title}</h3>
            <p className="text-gray-300">{description}</p>
        </div>
    );
}
