import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'

const PackageDetailsPage = () => {
    const { id } = useParams()
    const [travelers, setTravelers] = useState(2)

    const packageData = {
        'varanasi-prayagraj': {
            name: 'Divine Kashi Yatra Package',
            tagline: 'Experience the spiritual capital of India. A journey of moksha, culture, and divine grace.',
            location: 'Varanasi, Uttar Pradesh, India',
            duration: '3 Nights / 4 Days',
            price: 15999,
            originalPrice: 17999,
            discount: '10% OFF',
            badge: 'BESTSELLER',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEi8edpK6W1LZggDoG7a88KlXIV7lszJEWP7M4yrEG7217t17KCk1WDrtOqsEOIUY9DzoujXaxLaudAuxvT_pnZ9iMC-p5Ypq5B5LubgmpIhtsvRLq0FMLfYywhilcbDUsvFLkSOS8iuRRCDSh1_RJL4TEJijVm8zlUEGGyPzb7mWuXl-SdNyq4oEu9JRf-ndO96BHkojh2C8Um3kCxSKiv5M66jqzZjItod8kQde2M1V8gbTrvbbEZz4wv6Yd25gHUAa1AfKaiElh',
            highlights: [
                'Exclusive VIP Darshan at Kashi Vishwanath Temple',
                'Private boat ride for majestic Ganga Aarti',
                'Luxury Accommodation in 4-star hotels',
                'Visit to Sarnath (Buddhist Pilgrimage)',
                'Dedicated Spiritual Guide throughout the trip',
                'All local transfers in AC Private Cab'
            ],
            itinerary: [
                {
                    day: 1,
                    title: 'Arrival in Varanasi & Ganga Aarti',
                    description: 'Pick up from Varanasi Airport/Railway Station. Check-in to hotel. In the evening, witness the spectacular Ganga Aarti at Dashashwamedh Ghat. Overnight stay at hotel.',
                    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuD9MNVEFPYhnAiMp2d2nPQd-AMagB_zq4Xo_J4QaPYTfrfRcFExtRZJpm0myGctJaCuChaahHQGQmgRntXpNHIiI1On8oKFl9MQfgsI_g5Iaz_erCAq1V3WiNr8VNL3bAGruLxkx0sDvS-wUA3Zbe2PZ18xParssi4SNCrzPLV1RX-W1-6FE2YdB5aZrYsUzjeRZ9OXJ6HCdhAD_mwbxSaUcwpSqnZhkb2b_LjkC4Fgz-rEpVqRGdzKvonJI8BWlsBNEj5kfqmVfIU4']
                },
                {
                    day: 2,
                    title: 'Kashi Vishwanath & Temple Tour',
                    description: 'Early morning VIP Darshan at Kashi Vishwanath Temple. Later visit Annapurna Temple, Vishalakshi Temple and Kal Bhairav Temple. Afternoon free for leisure/shopping.',
                    images: [
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuDbIpMTeK_x35oGy1HgQYfrJtVKVxjicguOM9HLC41c6X7alVG5v8hCDBKey2iPjnoxUthAP_7g1RBAo70BBnF3KJMqkPdi_ilWp3fNsQ3d9kxVY9_w3MMmuXr0iSFD1m2N1SeBp22LOcPh5vV5BSjRfRreqOKJ4_4CXVv4Dl_gm6NHCCCEGwid2e9sCRSOFUGwMZ9PbJAf5HzE7LcJZlhFLTeMU6S3fNMlrvUSH9reGUT-yo9d3eZM_RVgmWTtUaqrqodacl6FrdP6',
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuBJYOn0hNIcycdlenEgCt5hkMmMyV5D_9S7JxpywhFbp5O82Hl9x88UqsjWxJvIDdrf-pE-D5_PJx23Zzss1KA58oIvEs44JCRe3w_IJ3oTr8hK7QSY-Sf5Md7K76c7P7m0rXvszZr1GnvNGx9Iy2CWeVX-iKIDDtZZ5jMh4stEIKp38522snxC3mxUgRrurPt05jXCHxmlu31QPrj8LlafPv_isObCulnkPWB6dDJ6Z9VEVAkBhb7je711bQVrAg-Wot0LRTnfb-9L'
                    ]
                },
                {
                    day: 3,
                    title: 'Sarnath Excursion',
                    description: 'Morning breakfast. Proceed for an excursion to Sarnath, where Lord Buddha preached his first sermon. Visit Dhamek Stupa, Chaukhandi Stupa and the Museum.',
                    images: []
                },
                {
                    day: 4,
                    title: 'Departure',
                    description: 'Morning breakfast at hotel. Transfer to Airport/Railway Station for your onward journey with divine memories.',
                    images: []
                }
            ],
            includes: [
                'Accommodation on twin sharing',
                'Breakfast & Dinner',
                'All transfers and sightseeing',
                'Toll taxes, Parking & Driver allowance'
            ],
            excludes: [
                'Air/Train fare',
                'Personal expenses (Laundry, Calls)',
                'Entrance fees to monuments',
                'Guide charges not mentioned'
            ]
        }
    }

    // Default package data for any ID
    const pkg = packageData[id] || packageData['varanasi-prayagraj']

    const relatedPackages = [
        { id: 'yoga-retreat', name: 'Yoga & Meditation Retreat', location: 'Rishikesh', duration: '5 Days / 4 Nights', price: 12500, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBly--kr1bTuNS5seDfM-ZG1JSnwt4SNP5WX9HZ-c6peiRfRd-6ZY83V8poTnxZxInNbKRATmTypWJR2tYmJwpxdr0pU3em04k9ezpPaDC0bU1vpwQ6CiySIAAsi05ptgjJn3qcw7mRRQbDJYLDz7F4ikGMHlA1-ZIFH4fjw8LSzyjTGenbwUpxJ4_DaBCZOcvUHlVeWkqYe4EFo04_M6grXQaGP_EWnIA-G9PpRbzvaoRuBfKsDAmvJZ54HeVOweP-_REprligDMhD' },
        { id: 'golden-temple', name: 'Golden Temple Pilgrimage', location: 'Amritsar', duration: '2 Days / 1 Night', price: 8500, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqFCeK9GHITAuv_5gupDALRcFfRt0mpeiB_f3SDC10meiMFDyTzbKY4ilJ58hIUXVMXczOGhHvDE4ZAoWgZVWHkenKPRc_0_gzJg1n_LFdCexfulB7IYT-9O92zKM9Ndy7QApAYXUOg8x5mFqorYaGcYJxE6pL8A98yo1zi7X6GPwPV6S3-rPhMgZIoHGVyTEQ3RoM9U02t5BCanxHC7dBjbc_U26RjC37Pn1ji4qZ2ypDgd-xJoOAq2wcq_-LdV-JwxNVQKQ4y2w3' },
        { id: 'kedarnath-heli', name: 'Kedarnath Yatra by Heli', location: 'Uttarakhand', duration: '4 Days / 3 Nights', price: 25000, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT1ZM5_B76OmjLPNJl93_fSU1xyxCEYIWV4p4ukbANou8jrldsCFaT3D1BRcFeGXmtj9f1qua0RfGXSymtoH7BPYHJOzYytnYhfyX16ku_bmHp5nprFNjV8OBL2m_tN4PkseRMVWc2VkGE6FLM_NhwWKysDugk8NaIO6-_cDspMPIZLAQO51c6VwqglRpIvJJZQzEBLnvuHtRJAjFtfRNdomHr1DSH-rPf0w865w9aepnIy2K_AZQv5VDbmfEwid6fBQiGe0BJ8609' },
        { id: 'tirupati-darshan', name: 'Tirupati Darshan Package', location: 'Tirupati', duration: '2 Days / 1 Night', price: 9999, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuOyclZASuNQGj6d-Ke3U5dqTD5DBOVWvPJkWA4lrPW8JV3TyZTVw-d4sbdS3Z94GqKBJmHb6LYpQJzVnkGxNqPqEkeK4rmKTzc5RScpNJ94sMCkEK0YeiS8CBIlgcKO2gEQ8OYDEF1oHMiqbURbo-Y0e2b27fj9hqf8HSi_E-h8tQg6Nypt-NrV1G05PZ71xAdaMy8b0RmSYXyrBLP1FNf0x_rd2CiK_hG-GW3wOAqDQBP5LVCW70pHr3tlEA4LfI2oUU3GV5_yaX' }
    ]

    return (
        <div className="min-h-screen bg-[#f6f8f6] text-[#0d1b0d]">
            {/* Hero Section */}
            <section className="relative w-full h-[500px] flex items-end pb-12">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%), url('${pkg.image}')` }}
                ></div>
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-10 text-white">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="bg-primary text-[#0d1b0d] text-xs font-bold px-2 py-1 rounded">{pkg.badge}</span>
                                <span className="flex items-center gap-1 text-sm font-medium bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
                                    <span className="material-symbols-outlined text-base">schedule</span> {pkg.duration}
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-2">{pkg.name}</h1>
                            <p className="text-lg text-gray-200">{pkg.tagline}</p>
                            <div className="flex items-center gap-2 mt-4 text-sm text-gray-300">
                                <span className="material-symbols-outlined text-primary">location_on</span>
                                {pkg.location}
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 py-3 rounded-lg font-bold text-sm transition-all flex items-center gap-2">
                                <span className="material-symbols-outlined">photo_library</span>
                                View Gallery
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <div className="w-full max-w-7xl mx-auto px-4 md:px-10 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
                    {/* Main Content */}
                    <div className="lg:col-span-8 flex flex-col gap-10">
                        {/* Highlights */}
                        <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">verified</span>
                                Package Highlights
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {pkg.highlights.map((highlight, i) => (
                                    <div key={i} className="flex gap-3 items-start">
                                        <span className="material-symbols-outlined text-primary mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                                        <p className="text-base text-gray-700">{highlight}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Itinerary */}
                        <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">map</span>
                                Itinerary Summary
                            </h2>
                            <div className="relative pl-8 border-l-2 border-dashed border-gray-200 space-y-10">
                                {pkg.itinerary.map((day, i) => (
                                    <div key={i} className="relative">
                                        <div className={`absolute -left-[41px] top-0 size-5 rounded-full border-4 border-white ${i === 0 ? 'bg-primary' : 'bg-gray-300'}`}></div>
                                        <div className="flex flex-col gap-2">
                                            <h3 className="text-lg font-bold">Day {day.day}: {day.title}</h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">{day.description}</p>
                                            {day.images.length > 0 && (
                                                <div className="flex gap-3 mt-2">
                                                    {day.images.map((img, j) => (
                                                        <div key={j} className="h-16 w-24 rounded-lg bg-gray-200 bg-cover bg-center" style={{ backgroundImage: `url('${img}')` }}></div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Includes/Excludes */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-green-50 border border-green-100 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span> Includes
                                </h3>
                                <ul className="space-y-3">
                                    {pkg.includes.map((item, i) => (
                                        <li key={i} className="flex gap-2 text-sm text-gray-800">
                                            <span className="material-symbols-outlined text-green-600 text-[18px]">check</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>do_not_disturb_on</span> Excludes
                                </h3>
                                <ul className="space-y-3">
                                    {pkg.excludes.map((item, i) => (
                                        <li key={i} className="flex gap-2 text-sm text-gray-600">
                                            <span className="material-symbols-outlined text-gray-400 text-[18px]">close</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24 flex flex-col gap-6">
                            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 overflow-hidden relative">
                                <div className="absolute top-0 right-0 bg-primary text-[#0d1b0d] text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    {pkg.discount}
                                </div>
                                <div className="mb-6">
                                    <p className="text-sm text-gray-500">Starting from</p>
                                    <div className="flex items-end gap-2">
                                        <span className="text-3xl font-black tracking-tight">₹{pkg.price.toLocaleString()}</span>
                                        <span className="text-sm text-gray-400 line-through mb-1">₹{pkg.originalPrice.toLocaleString()}</span>
                                        <span className="text-sm text-gray-500 mb-1">/ person</span>
                                    </div>
                                    <p className="text-xs text-green-600 mt-1">*Price based on double occupancy</p>
                                </div>
                                <hr className="border-gray-100 mb-6" />
                                <div className="space-y-4 mb-6">
                                    <label className="block">
                                        <span className="text-sm font-medium mb-1 block text-gray-700">Select Travel Date</span>
                                        <div className="flex items-center bg-[#f8fcf8] border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-primary transition-colors">
                                            <span className="material-symbols-outlined text-gray-400 mr-2">calendar_month</span>
                                            <input className="bg-transparent border-none p-0 text-sm w-full focus:ring-0 text-gray-800 placeholder:text-gray-400" type="date" />
                                        </div>
                                    </label>
                                    <label className="block">
                                        <span className="text-sm font-medium mb-1 block text-gray-700">Travelers</span>
                                        <div className="flex items-center bg-[#f8fcf8] border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-primary transition-colors">
                                            <span className="material-symbols-outlined text-gray-400 mr-2">group</span>
                                            <input
                                                className="bg-transparent border-none p-0 text-sm w-full focus:ring-0 text-gray-800 placeholder:text-gray-400"
                                                min="1"
                                                placeholder="Number of people"
                                                type="number"
                                                value={travelers}
                                                onChange={(e) => setTravelers(e.target.value)}
                                            />
                                        </div>
                                    </label>
                                </div>
                                <a
                                    href="https://wa.me/919876543210"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-primary hover:bg-[#0fd60f] text-[#0d1b0d] font-bold text-lg rounded-lg py-3.5 flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-500/20 mb-3"
                                >
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
                                    </svg>
                                    Enquire on WhatsApp
                                </a>
                                <button className="w-full bg-[#f8fcf8] hover:bg-gray-100 text-gray-800 font-bold text-sm rounded-lg py-3 transition-colors border border-gray-200">
                                    Download Brochure
                                </button>
                                <div className="mt-4 flex justify-center items-center gap-4 text-xs text-gray-500">
                                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm text-primary">verified_user</span> Verified</span>
                                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm text-primary">thumb_up</span> 4.8/5 Rated</span>
                                </div>
                            </div>
                            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3">
                                <span className="material-symbols-outlined text-blue-600">support_agent</span>
                                <div>
                                    <h4 className="text-sm font-bold text-blue-900">Need Help?</h4>
                                    <p className="text-xs text-blue-800 mt-1">Call our experts for a customized plan. <br /> <strong>+91 98765 43210</strong></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Packages */}
            <section className="bg-white py-12 mt-auto border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 md:px-10">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">You Might Also Like</h2>
                        <Link to="/packages" className="text-primary text-sm font-bold hover:underline">View All Packages</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {relatedPackages.map((pkg) => (
                            <Link to={`/packages/${pkg.id}`} key={pkg.id} className="group cursor-pointer rounded-lg overflow-hidden bg-[#f6f8f6] border border-gray-100 shadow-sm hover:shadow-md transition-all">
                                <div className="h-40 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url('${pkg.image}')` }}></div>
                                <div className="p-4">
                                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                                        <span className="material-symbols-outlined text-sm">location_on</span> {pkg.location}
                                    </div>
                                    <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors">{pkg.name}</h3>
                                    <p className="text-sm text-gray-500">{pkg.duration}</p>
                                    <div className="mt-3 font-bold text-sm">₹{pkg.price.toLocaleString()}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default PackageDetailsPage
