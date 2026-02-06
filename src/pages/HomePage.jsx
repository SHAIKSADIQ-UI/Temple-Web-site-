import { Link, useNavigate } from 'react-router-dom'
import { useState, useRef } from 'react'

const HomePage = () => {
    // Search State
    const [destination, setDestination] = useState('')
    const [dates, setDates] = useState('')
    const navigate = useNavigate()

    const handleSearch = () => {
        navigate(`/packages?destination=${destination}&date=${dates}`)
    }

    // Carousel Logic
    const scrollRef = useRef(null)

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef
            const scrollAmount = direction === 'left' ? -400 : 400
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
        }
    }

    const destinations = [
        {
            id: 'varanasi',
            name: 'Varanasi',
            subtitle: 'The City of Eternal Light',
            state: 'Uttar Pradesh',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHeEuMtUMwYFSqGNyj-q9pQDY8m32dwXM64hvLFCDAoT85rcLVMpPOz0g7-jU_ho3sAHkQK_WeB8DqowP4PfBvb6gUw1du2yVw7wOfwwIZrdagaxCBFXWJVDPgz3IXRmruozYNt4FadItyTpAJ3u9ydEj50oDJof_cu4_2f7hxuaNQ8mgrVuHzGPlzIKgY5702QP3GrQdVw-KEo8CA2zIwoLtNsVDxgIyTsz6D0qrO93kEP3CMNQ66SFN6WuxRdEpS_hi2aI9RHDxB'
        },
        {
            id: 'kedarnath',
            name: 'Kedarnath',
            subtitle: 'Shiva’s Divine Abode',
            state: 'Uttarakhand',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJUjKmfrwZkWgS8pgmc0CGUIeCy1DrFYN3QbHA_MREO1cYEAwww0VMnarxL1u71t3hNAIdqNA1ib4QtTl35onAG8_KeoITgE9uRpSu3hZXQ-dyBkbrE9ZSGHSABjN7O6-cs8KRKHNQo4FoVCPLp3w1Ta-rv0ls7SIhRQX3se0ZFuzf5t4XaPGNurzi1rjmYKcS5WENR3GaIqg__OkIuoy0f2VH9imOsbunTdnvdkBVaQj5NDHT4sVDFrEZ-ioIyD9PVR1iGNcBb4ek'
        },
        {
            id: 'madurai',
            name: 'Madurai',
            subtitle: 'Soul of Tamil Nadu',
            state: 'Tamil Nadu',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDws3q65ctSfaue0wfF9otl9K0jshdRqGpfZOt7_MHQ6cQUBtJ2Z3I0Wm2J79tBvWWhGzGNV3GHKRtrJYzM8ybpCmagRRX9ftZ1e99sMWiZLQdzHZJtuQAgDx8l0BAekKNoU7w2PG7k6-KD_hA33tRFlWLSpkGW6OsBoof_DsQ7FhJ-6AEUFDa5vUFZzTyGGcaMc2gPZXgpQgZ9hd9u8WDrE0kEKZ2XmIIAm84S17B1Kt8ffLfRwzUtRggdqPuHMWRtULlWUiIMRhDy'
        },
        {
            id: 'amritsar',
            name: 'Amritsar',
            subtitle: 'The Golden Sanctuary',
            state: 'Punjab',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBstlHJn8j8ZhrZfuXzgsEEYGJpLIBCd9oPKiRIsZsX9OQLgi9QnSqxbzfepGPERzxZvXdhPUuxcnitOwkbTKBvzFrs3J4QD9QJ3Rv9RuzYm4ZDUztU8-qWZFL5-4nssyYYE2itRIQflK_uOrQLHVsrVuBYRFu-Zdp-GpFIvITMasNteHCKbo-hddAGYZIJlnNLJU626v0qxGCxHK1QJ5YVT-2--CsY2TvRcK2qtR5BbTQPvTNoo-a04uL6A3V6qE-m17OG_VGaUOrX'
        }
    ]

    const packages = [
        {
            id: 'himalayan-soul',
            name: 'The Himalayan Soul Quest',
            description: 'A sacred ascent to the divine shrines of Chardham. Experience grace amidst the snowy peaks.',
            duration: '12 Days',
            badge: 'Signature Yatra',
            rating: 'Highly Rated',
            features: ['Helicopter Add-on', 'Premium Stays', 'Sattvic Meals'],
            price: '₹28,500',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaF4xbIekBHLKOnDytaLIAqye2vbWI49ccebDK2GpMQSCfB25iuQ9C0kCBrXuIOQvdOYKUMx73CinGwH2pWSB1rB6UVvRZmdjn39RygHx7zR83gaaj5p2wPPK1hjjUwFBCUELxJYBTt2II70pkVM6rhK4qy-4ANpaMDkVMGyk2LyCsDERRpj6rz5YPqtdNQevW83XTq4Ysmsmx_b8u6sk4CzadJKLOy-pYJSL_9SL05EJOkz4i_1-plGrgSqsnjMzOqW08CCck-VGC'
        },
        {
            id: 'ganges-retreat',
            name: 'Ganges Spirit Retreat',
            description: 'Witness the majestic Aarti, meditate by the holy river, and find your center in Rishikesh.',
            duration: '4 Days',
            badge: null,
            rating: 'Wellness',
            features: ['Yoga Daily', 'Boat Ride', 'Ayurveda'],
            price: '₹12,499',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdLyNPukSR0l-a5RVRyDiQXNOknxDIFK_Umj5DnvY-lgHJsCiDHiQffXxAdZIcrpJcWwIQwX_kcYr7V3WEqANLLwQcgRd_TCK0qBW8lxK-wohCbuGBUbzrkbGULQefXbjlh_097Gx46J2Oh8DJwTyfEP4shf_0c-uwrOjL8_qcnOQDeGT9WzBoAAeFXJpfDYoOzop6VhgSZDIl1E925mUNrt7hMAM8uJMpaj9Loxog_QhLDTr1g_Cv_SxFrcmD0QUeV76Loo5Bb1i2'
        },
        {
            id: 'southern-trail',
            name: 'Southern Divine Trail',
            description: 'Marvel at the architectural wonders of Madurai, Rameshwaram, and the tip of India.',
            duration: '7 Days',
            badge: null,
            rating: 'Heritage',
            features: ['VIP Darshan', 'Private AC Cab', 'Guide'],
            price: '₹22,999',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHWMDIiJaIKUbhcmB25047ps5pedBgVmb2I4UB1acjTwvsnf0pBAWhgieAxA4oEHeh7f3aafep7Miu4XkkblA8XMc-GXgqhzigf6TiLF01LesxJQFLPdYZMD4WT5SiyQlq-yCYV-H3se_JY-MhyOW72blUgXBpyEF3G6vPgezEccC2d44wt3iIBVm5Am6O_84hzsXg4Z6kZ5-w_GFoqpc2og0fC3jMCpGPojC28FZEZYyRQph-bPj7maEo6K0AYX_sRa46rOpTb5oz'
        },
        {
            id: 'golden-temple',
            name: 'Golden Temple & Punjab',
            description: 'Immerse in the selfless service and devotion at the Golden Temple.',
            duration: '3 Days',
            badge: 'Trending',
            rating: 'Divine',
            features: ['Langar Seva', 'Wagah Border', 'Heritage Walk'],
            price: '₹18,500',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBegf75x3SiCUOJTyuWJ-FGCxKYOriq3FzCBiLQqH3zb5XZqk7Qh8d-Sw9MNylFPTBcl4FFhTHMPr7GW_6kT_2DzbXz8GRtpRRiw3Llyrgg12_FhdSx29Vkcl3_nOdTzfSnutGH-UzhRzkOABvAHijSG1zx5_aTBwhACC7cQDkTkqrZ9HRNtqae0Zuiczx4f1zwt5LNc4qYPVxy0szJMSPQV5J5qwiJpsFTdphX6sDmEAab4_ThuHhNkEst6kVZthfF3IE7iS3K1D08'
        }
    ]

    return (
        <div className="min-h-screen bg-[#F5F2EA]">
            {/* Hero Section */}
            <section className="relative w-full h-[700px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0F281E]/40 via-[#0F281E]/20 to-[#F5F2EA] z-10"></div>
                    <img
                        alt="Serene temple at sunrise with golden light"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAytc_84vKz1rVBP2feHd-d29ZG8lIskyDhfv8UlP-Ds9DaqsoGdKuPNO2tp297hmrVWhxdKFlFsgFpBa6jqhJjpABU4WHTUbYl6XWikyQQNc477gerFiSuMMFRm42yxq09ItrWALR6ejouhxErkXnzFrnb74SoG8EP_t8O95jkZLbig_0myy9wwkyuyB7f1DKGQjUZq-zyrrM6f_ds-GSn_0G5T73KQWj2X-GOzMKeyKYF0EjPWHd2a3BiqVSEvK5KXG5bsEhhUQ9g"
                    />
                </div>
                <div className="relative z-20 container mx-auto px-4 text-center mt-10">
                    <div className="inline-block mb-4 px-4 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium tracking-widest uppercase">
                        Find your inner peace
                    </div>
                    <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-serif font-medium mb-6 tracking-tight drop-shadow-xl">
                        Walk the Path of the Gods
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
                        Discover divine tranquility with our thoughtfully curated pilgrimage experiences. Let grace guide your journey.
                    </p>
                    {/* Search Bar */}
                    <div className="bg-white/70 backdrop-blur-xl p-2 rounded-full shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-2">
                        <div className="flex-1 flex items-center px-6 h-14 border-b md:border-b-0 md:border-r border-gray-300/30">
                            <span className="material-symbols-outlined text-[#D4AF37] text-2xl mr-3">temple_hindu</span>
                            <div className="flex flex-col items-start w-full">
                                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Destination</label>
                                <input
                                    className="w-full bg-transparent border-none p-0 focus:ring-0 text-[#0F281E] placeholder-[#0F281E]/50 text-base font-serif"
                                    placeholder="Where is your soul calling?"
                                    type="text"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex-1 flex items-center px-6 h-14 border-b md:border-b-0 md:border-r border-gray-300/30">
                            <span className="material-symbols-outlined text-[#D4AF37] text-2xl mr-3">calendar_month</span>
                            <div className="flex flex-col items-start w-full">
                                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Dates</label>
                                <input
                                    className="w-full bg-transparent border-none p-0 focus:ring-0 text-[#0F281E] placeholder-[#0F281E]/50 text-base font-serif"
                                    placeholder="Select dates"
                                    type="date"
                                    value={dates}
                                    onChange={(e) => setDates(e.target.value)}
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleSearch}
                            className="bg-[#0F281E] hover:bg-[#0F281E]/90 text-white font-medium px-8 h-14 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg"
                        >
                            <span className="material-symbols-outlined">search</span>
                            Begin Journey
                        </button>
                    </div>
                </div>
            </section>

            {/* Divine Destinations Section */}
            <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto w-full" id="destinations">
                <div className="text-center mb-16">
                    <span className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-2 block">Sacred Sites</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#0F281E] mb-4">Divine Destinations</h2>
                    <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-4"></div>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg font-light">Explore the most blessed sanctuaries and immerse yourself in sacred traditions.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {destinations.map((dest) => (
                        <Link to={`/temples/${dest.id}`} key={dest.id} className="group block">
                            <div className="overflow-hidden rounded-t-2xl aspect-[3/4] relative shadow-md">
                                <div className="absolute inset-0 bg-[#0F281E]/20 group-hover:bg-transparent transition-colors z-10"></div>
                                <img alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={dest.image} />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-20">
                                    <h3 className="text-2xl font-serif text-white font-medium mb-1 group-hover:text-[#D4AF37] transition-colors">{dest.name}</h3>
                                    <p className="text-white/80 text-sm font-light">{dest.subtitle}</p>
                                </div>
                            </div>
                            <div className="bg-white p-4 rounded-b-2xl border-x border-b border-[#E2DCC8] shadow-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">{dest.state}</span>
                                    <span className="material-symbols-outlined text--[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors">arrow_outward</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <Link to="/packages" className="inline-flex items-center gap-2 text-[#0F281E] font-serif italic text-lg hover:text-[#D4AF37] transition-colors border-b border-[#D4AF37] pb-1">
                        View all sacred destinations <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-[#0F281E] text-white py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <div className="flex flex-col items-center text-center p-6">
                            <div className="size-16 rounded-full border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] mb-4 bg-[#D4AF37]/10">
                                <span className="material-symbols-outlined text-3xl">temple_buddhist</span>
                            </div>
                            <h4 className="font-serif font-medium text-2xl mb-2 text-[#D4AF37]">Authentic Experiences</h4>
                            <p className="text-white/70 font-light">Guided by spiritual experts who understand the sanctity of every step.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6">
                            <div className="size-16 rounded-full border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] mb-4 bg-[#D4AF37]/10">
                                <span className="material-symbols-outlined text-3xl">spa</span>
                            </div>
                            <h4 className="font-serif font-medium text-2xl mb-2 text-[#D4AF37]">Comfort & Grace</h4>
                            <p className="text-white/70 font-light">Premium accommodations and transport to ensure a serene yatra.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6">
                            <div className="size-16 rounded-full border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] mb-4 bg-[#D4AF37]/10">
                                <span className="material-symbols-outlined text-3xl">volunteer_activism</span>
                            </div>
                            <h4 className="font-serif font-medium text-2xl mb-2 text-[#D4AF37]">Sacred Promise</h4>
                            <p className="text-white/70 font-light">We handle the details so you can focus entirely on your devotion.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Packages Section */}
            <section className="py-24 px-4 md:px-8 w-full bg-[#0F281E] relative overflow-hidden" id="packages">
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#D4AF37]/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-green-900/40 blur-[120px] rounded-full"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                        <div>
                            <span className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-2 block">Curated Pilgrimages</span>
                            <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-2">Journeys for the Soul</h2>
                            <p className="text-white/60 font-light text-lg">Embark on a voyage of spiritual discovery.</p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => scroll('left')}
                                className="size-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-[#0F281E] transition-colors"
                            >
                                <span className="material-symbols-outlined">arrow_back</span>
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                className="size-10 rounded-full bg-[#D4AF37] text-[#0F281E] flex items-center justify-center hover:bg-white transition-colors"
                            >
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                    <div
                        ref={scrollRef}
                        className="flex gap-8 overflow-x-auto pb-8 snap-x scroll-smooth hide-scrollbar"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {packages.map((pkg) => (
                            <div key={pkg.id} className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-start bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden group hover:bg-white/10 transition-all duration-300">
                                <div className="relative h-64 overflow-hidden">
                                    <img alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" src={pkg.image} />
                                    {pkg.badge && (
                                        <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#0F281E] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                            {pkg.badge}
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="material-symbols-outlined text-[#D4AF37] text-sm">stars</span>
                                        <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider">{pkg.rating}</span>
                                    </div>
                                    <h3 className="text-2xl font-serif text-white font-medium mb-3 group-hover:text-[#D4AF37] transition-colors">{pkg.name}</h3>
                                    <p className="text-white/70 text-sm mb-6 line-clamp-2 font-light leading-relaxed">{pkg.description}</p>
                                    <div className="grid grid-cols-2 gap-y-4 mb-6 border-t border-white/10 pt-4">
                                        <div className="flex items-center gap-2 text-sm text-white/80">
                                            <span className="material-symbols-outlined text-[#D4AF37] text-[18px]">calendar_clock</span>
                                            {pkg.duration}
                                        </div>
                                        {pkg.features.slice(0, 3).map((feat, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm text-white/80">
                                                <span className="material-symbols-outlined text-[#D4AF37] text-[18px]">{i === 0 ? 'flight_class' : i === 1 ? 'bed' : 'soup_kitchen'}</span>
                                                {feat}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div>
                                            <span className="text-xs text-white/50 uppercase tracking-wider">Per Person</span>
                                            <div className="text-xl font-serif text-white">{pkg.price}<span className="text-sm font-sans text-white/50 font-light">+</span></div>
                                        </div>
                                        <Link to={`/packages/${pkg.id}`} className="px-5 py-2 rounded-lg bg-white/10 hover:bg-[#D4AF37] hover:text-[#0F281E] text-white border border-white/20 hover:border-[#D4AF37] transition-all text-sm font-medium">
                                            View Itinerary
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <div className="bg-[#D4AF37]/20 text-[#0F281E] py-20 px-4 border-t border-[#D4AF37]/20">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="material-symbols-outlined text-5xl text-[#D4AF37] mb-4">leaf_spark</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-[#0F281E]">Join our Spiritual Community</h2>
                    <p className="text-[#0F281E]/70 mb-8 max-w-lg mx-auto">Subscribe to receive stories of grace, exclusive yatra offers, and divine inspiration.</p>
                    <div className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto shadow-xl rounded-lg overflow-hidden">
                        <input className="flex-1 px-6 py-4 bg-white text-[#0F281E] border-none focus:ring-0 placeholder-[#0F281E]/40" placeholder="Your email address" type="email" />
                        <button className="bg-[#0F281E] text-[#D4AF37] font-bold px-8 py-4 hover:bg-[#0F281E]/90 transition-colors uppercase tracking-wider text-sm">Subscribe</button>
                    </div>
                </div>
            </div>

            {/* WhatsApp FAB */}
            <a aria-label="Contact on WhatsApp" className="fixed bottom-8 right-8 z-50 flex items-center justify-center size-16 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 transition-transform border-4 border-white/20" href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <span className="material-symbols-outlined text-3xl">chat</span>
            </a>
        </div>
    )
}

export default HomePage
