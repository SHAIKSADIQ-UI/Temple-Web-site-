import { useState } from 'react'

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        // For demo, just show success message
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
        setFormData({ name: '', email: '', phone: '', message: '' })
    }

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-text-main mb-4">Contact & Support</h1>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Have questions about our pilgrimages? We're here to help you plan your spiritual journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white rounded-xl p-8 border border-border-light">
                        <h2 className="text-xl font-bold mb-6">Send us a Message</h2>

                        {submitted && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                                Thank you! Your message has been sent. We'll get back to you shortly.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium mb-1">Your Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter your full name"
                                    className="input"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email Address</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="you@example.com"
                                    className="input"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="+91 98765 43210"
                                    className="input"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Your Message</label>
                                <textarea
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Tell us about your pilgrimage plans..."
                                    rows={5}
                                    className="input h-auto py-3"
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary w-full">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        {/* Info Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-white rounded-xl p-6 border border-border-light">
                                <span className="material-symbols-outlined text-primary text-2xl mb-3">location_on</span>
                                <h3 className="font-bold mb-2">Office Address</h3>
                                <p className="text-text-muted text-sm">
                                    108 Temple Road, Varanasi<br />
                                    Uttar Pradesh, India 221001
                                </p>
                            </div>
                            <div className="bg-white rounded-xl p-6 border border-border-light">
                                <span className="material-symbols-outlined text-primary text-2xl mb-3">call</span>
                                <h3 className="font-bold mb-2">Phone</h3>
                                <p className="text-text-muted text-sm">
                                    +91 98765 43210<br />
                                    +91 12345 67890
                                </p>
                            </div>
                            <div className="bg-white rounded-xl p-6 border border-border-light">
                                <span className="material-symbols-outlined text-primary text-2xl mb-3">mail</span>
                                <h3 className="font-bold mb-2">Email</h3>
                                <p className="text-text-muted text-sm">
                                    namaste@divinejourneys.com<br />
                                    support@divinejourneys.com
                                </p>
                            </div>
                            <div className="bg-white rounded-xl p-6 border border-border-light">
                                <span className="material-symbols-outlined text-primary text-2xl mb-3">schedule</span>
                                <h3 className="font-bold mb-2">Working Hours</h3>
                                <p className="text-text-muted text-sm">
                                    Mon - Sat: 9 AM - 7 PM<br />
                                    Sunday: 10 AM - 4 PM
                                </p>
                            </div>
                        </div>

                        {/* WhatsApp CTA */}
                        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-xl p-6 text-white">
                            <h3 className="font-bold text-xl mb-2">Quick Response on WhatsApp</h3>
                            <p className="text-white/80 mb-4">Get instant answers to your queries</p>
                            <a
                                href="https://wa.me/919876543210"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-white text-green-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <span className="material-symbols-outlined">chat</span>
                                Chat Now
                            </a>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-white rounded-xl border border-border-light overflow-hidden">
                            <div className="aspect-video bg-gray-200 flex items-center justify-center">
                                <div className="text-center p-8">
                                    <span className="material-symbols-outlined text-gray-400 text-5xl mb-3">map</span>
                                    <p className="text-gray-500">Interactive map would appear here</p>
                                </div>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="bg-white rounded-xl p-6 border border-border-light">
                            <h3 className="font-bold mb-4">Follow Us</h3>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">public</span>
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">photo_camera</span>
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">smart_display</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactPage
