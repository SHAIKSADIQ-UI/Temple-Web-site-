const AboutPage = () => {
    return (
        <div className="min-h-screen bg-background-light">
            {/* Hero Section */}
            <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                    <img
                        alt="Serene spiritual journey"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx48VGDwQkiQRy6YvCo67ZKJk_gH7TE07hkDSJG750LKcQT9H4I_IpO3xsjHlcl6wnRC7aQ2aGgHs9JEVML-lOweslqIob2pfo7t2MgHNzsa0jwE5OfEaxqm-G0yHrg_3J5cNzen10j0uSxOp_O1fTjRDWRec4jeBBtwtkPu40HPXOl66x1uVc2EpvNhLZm-qKfwG2U82ywKC_Ytd74B7I-vg44WXnEsDYUnmrgO9kZCk2en1lX7-6t_gtNFRkdSx5rbta6-WunbY3"
                    />
                </div>
                <div className="relative z-20 container mx-auto px-4 text-center mt-10">
                    <span className="bg-primary/90 text-[#0d1b0d] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
                        About Us
                    </span>
                    <h1 className="text-white text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6 drop-shadow-xl">
                        Journeys for the Soul
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl font-normal max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                        We bridge the gap between seekers and the divine, offering curated pilgrimages that reconnect you with your inner peace.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="w-full max-w-[1280px] mx-auto px-6 lg:px-20 py-16 md:py-24">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1 flex flex-col gap-6">
                        <div className="flex items-center gap-2 text-primary">
                            <span className="material-symbols-outlined text-3xl">history_edu</span>
                            <span className="font-bold text-sm tracking-widest uppercase text-text-muted">Our Story</span>
                        </div>
                        <h2 className="text-4xl font-bold text-text-main leading-tight">Born from devotion, guided by faith.</h2>
                        <div className="space-y-4 text-text-main/80 text-lg leading-relaxed">
                            <p>
                                Our platform started from a personal quest. When our founders sought authentic spiritual guides for a pilgrimage to Varanasi, they found chaos instead of clarity.
                            </p>
                            <p>
                                We realized that the journey to the divine shouldn't be a struggle against logistics. It should be a seamless flow of energy. Thus, Spiritual Journeys was born—to bridge the gap between seekers and the ancient legends of our sacred temples.
                            </p>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <div
                            className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-cover bg-center"
                            style={{
                                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB69pXIr0dNmc7JA1zrnvpbgsWXxlpbda1Er6MUbVB9LFmqD0U_6tJMV6uoJATzNqVf6saeKjGXiFAdPBETCoVLS57hFNy3F8ZiNIoDx_vwecUB8kfkIDQtNw5iF7hcKT_vqM20VJh8I3W2FwE2_0Nvley6lUHK7OPKAGR1ZnW5tOp6rmUvyvhllaNww3wJH1XJS3QhUIBhNyQFSiRYbDBQNtzSvlNOlah2-L8Ketqu7J9qE3VrUBoywJzJ_EGExafAllg5qSwfmm2b')`
                            }}
                        />
                    </div>
                </div>
            </section>

            {/* Our Mission Section */}
            <section className="w-full bg-[#f1fcf1] py-20 px-6">
                <div className="max-w-[960px] mx-auto text-center flex flex-col items-center gap-8">
                    <span className="bg-white p-4 rounded-full shadow-sm text-primary">
                        <span className="material-symbols-outlined text-4xl">volunteer_activism</span>
                    </span>
                    <h2 className="text-text-main text-3xl md:text-4xl font-bold">Our Mission</h2>
                    <p className="text-xl md:text-2xl font-light leading-relaxed text-text-main italic">
                        "To make spiritual travel accessible, safe, and deeply meaningful for every seeker. We believe the journey is as important as the destination."
                    </p>
                    <div className="h-1 w-20 bg-primary rounded-full mt-4" />
                </div>
            </section>

            {/* Why Travel With Us Section */}
            <section className="w-full max-w-[1280px] mx-auto px-6 lg:px-20 py-20 md:py-28">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-text-main mb-4">Why Travel With Us</h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        We take care of the earthly details so you can focus on the celestial experience.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {/* USP 1 */}
                    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                        <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-2">
                            <span className="material-symbols-outlined text-3xl">verified_user</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main">Verified Guides</h3>
                        <p className="text-text-main/70 leading-relaxed">
                            Local experts who don't just know the directions, but the legends, rituals, and hidden stories of every temple.
                        </p>
                    </div>
                    {/* USP 2 */}
                    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                        <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-2">
                            <span className="material-symbols-outlined text-3xl">spa</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main">Curated Stays</h3>
                        <p className="text-text-main/70 leading-relaxed">
                            Rest your body and soul in ashrams and boutique hotels hand-selected for their peace, cleanliness, and proximity to the divine.
                        </p>
                    </div>
                    {/* USP 3 */}
                    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                        <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-2">
                            <span className="material-symbols-outlined text-3xl">handshake</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main">Seamless Travel</h3>
                        <p className="text-text-main/70 leading-relaxed">
                            From transportation to temple tickets, we handle all the logistics. You simply focus on your prayer and connection.
                        </p>
                    </div>
                </div>
            </section>

            {/* WhatsApp CTA Section */}
            <section className="w-full max-w-[960px] mx-auto px-6 lg:px-20 pb-24">
                <div className="bg-gradient-to-br from-[#0d1b0d] to-[#1a331a] rounded-2xl p-10 md:p-14 text-center text-white relative overflow-hidden">
                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary opacity-10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-primary opacity-10 rounded-full blur-3xl" />
                    <div className="relative z-10 flex flex-col items-center gap-6">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ready to start your Yatra?</h2>
                        <p className="text-gray-300 max-w-lg mx-auto text-lg">
                            Every journey begins with a single step. Let's discuss your custom pilgrimage package today.
                        </p>
                        <a
                            href="https://wa.me/919876543210"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 bg-primary hover:bg-green-400 text-[#0d1b0d] font-bold text-lg py-4 px-8 rounded-full transition-transform transform hover:scale-105 shadow-lg mt-4"
                        >
                            <span className="material-symbols-outlined">chat</span>
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutPage
