import { useParams } from 'react-router-dom'
import { useState } from 'react'

const TempleDetailsPage = () => {
    const { id } = useParams()

    const templeData = {
        kedarnath: {
            name: 'Kedarnath Temple',
            location: 'Rudraprayag, Uttarakhand, India',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwlA5cWAG5zUCoWi6BhBaY2DaXumrt_KrqOXg_P7lBPSSg-MtvxY_lHnExTx2G34jXW_aT2GEUiWj3ppF12jWGqPPEDrRQMy_P46liUz0HVcoRiadh3AbaCdsKgGegdxDpsa_SPGANoBiED67k1Zamo3JfhkSMay6HAgdWHUI7BR4k3Rx9LzIfrRa5E7U8j24oIyO8bGPCktEj3BlYzrFaUp13FMvXyI-_uPCjSD2l_Kus3grSlool1eQBMTqL189QM5Hke3JYf6aN',
            description: [
                'One of the twelve Jyotirlingas, Kedarnath is located amidst the majestic Himalayas, near the Chorabari Glacier, which is the source of the Mandakini river. Dedicated to Lord Shiva, the ancient temple stands at an altitude of 3,583 m (11,755 ft).',
                'Due to extreme weather conditions, the temple is open to the general public only between the months of April (Akshaya Tritiya) and November (Kartik Purnima). During the winters, the vigraha (deity) from the Kedarnath temple is carried down to Ukhimath and where the deity is worshiped for the next six months.'
            ],
            timings: '4:00 AM - 9:00 PM',
            bestTime: 'May to October',
            entryFee: 'Free for all',
            highlights: [
                'Ancient stone architecture dating back to the 8th Century AD.',
                'Scenic 16km trek from Gaurikund base camp.',
                'Breathtaking views of Kedar Dome and snowy peaks.',
                'Nearby Bhairavnath Temple offering panoramic valley views.'
            ],
            gallery: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuC2lX0Y8gBON8tHFXfOuFwDMyeQnsOK7Z1-VYdeeZyDL7wwxmfULyo8Yz4swX9i1MI5zkojZzCL50mlJJzxECVkFiPISqL_YmvJx4kRccuvEcs3IYPoJiCbTgrLMVGfQ9LIoyfi7iOzlHxtbgWwmnsei6ySslNzrnQUIW8HmTxTw9R77LBvr01hVtPdSPPl3Qss8dOUJk5YkIt-ImSBoM1l-I9jnp3yBp-w80sBk3I92A9sNNCjdiFc8-yIqIpKuzBLwLss6qmmDbHK',
                'https://lh3.googleusercontent.com/aida-public/AB6AXuB11zQygnBOyogJXiq9Y_dMC_WDTR3X4PPUFlI03bPovry_BSyHNsflglv4Bl8CxuZmPgULodZS-m98pWPTh2C5574JcdKaT3NOVu3ONiccUfciExCtKxe_Qm-QT4XNNj2oM9ORHbwGgy97qeqp5_V2cla4ekdC92l515HbisuAmFQxchGXpvrDAsQJjxrTBuCApaAnpmcIoTgFosWjS6KwH6mZelGd9uXmhpw4fRK3FMyNZfeOQaLL2RXmS4vysrhIUkCFabSQxPUe',
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDsYxLHpBFXwOn3zRgRenrOINPPGNlAVy_b-0LL-hKLKytzJTeJKaG-KKqH31wzcuZ7bnljtW01TbFVIMO6eevyb1k18MfYTl1vZBrF8ouJDOF3LMM7WiQ1uENr0UI9i8Sz9kO1BuV7m8FHI8vLpbjpTWF8V_P6Fr3cMGbVlwpGuljSmunvavPu2ebXHYetHQ_jmNYbYI-9Cbb_J2rnZKnbWILc79cWTILYGyzsc7nZoSTxNUA44mMk8xFtfYWLhZSjTzyeuHjRPA2y'
            ]
        },
        varanasi: {
            name: 'Kashi Vishwanath',
            location: 'Varanasi, Uttar Pradesh, India',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHeEuMtUMwYFSqGNyj-q9pQDY8m32dwXM64hvLFCDAoT85rcLVMpPOz0g7-jU_ho3sAHkQK_WeB8DqowP4PfBvb6gUw1du2yVw7wOfwwIZrdagaxCBFXWJVDPgz3IXRmruozYNt4FadItyTpAJ3u9ydEj50oDJof_cu4_2f7hxuaNQ8mgrVuHzGPlzIKgY5702QP3GrQdVw-KEo8CA2zIwoLtNsVDxgIyTsz6D0qrO93kEP3CMNQ66SFN6WuxRdEpS_hi2aI9RHDxB',
            description: [
                'Kashi Vishwanath Temple is one of the most famous Hindu temples dedicated to Lord Shiva. It is located in Vishwanath Gali of Varanasi, Uttar Pradesh, India. The temple stands on the western bank of the holy river Ganga, and is one of the twelve Jyotirlingas, the holiest of Shiva temples.',
                'The main deity is known by the name Vishwanath or Vishveshvara offering the meaning Ruler of The Universe. Varanasi city is also called Kashi, and hence the temple is popularly called Kashi Vishwanath Temple.'
            ],
            timings: '3:00 AM - 11:00 PM',
            bestTime: 'October to March',
            entryFee: 'Free (Special Darshan Paid)',
            highlights: [
                'Golden Spire (Shikhar) donated by Maharaja Ranjit Singh.',
                'Aarti Ceremony is a visually spiritual experience.',
                'Located on the banks of holy River Ganges.',
                'Part of the Kashi Vishwanath Corridor.'
            ],
            gallery: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDbIpMTeK_x35oGy1HgQYfrJtVKVxjicguOM9HLC41c6X7alVG5v8hCDBKey2iPjnoxUthAP_7g1RBAo70BBnF3KJMqkPdi_ilWp3fNsQ3d9kxVY9_w3MMmuXr0iSFD1m2N1SeBp22LOcPh5vV5BSjRfRreqOKJ4_4CXVv4Dl_gm6NHCCCEGwid2e9sCRSOFUGwMZ9PbJAf5HzE7LcJZlhFLTeMU6S3fNMlrvUSH9reGUT-yo9d3eZM_RVgmWTtUaqrqodacl6FrdP6',
                'https://lh3.googleusercontent.com/aida-public/AB6AXuD9MNVEFPYhnAiMp2d2nPQd-AMagB_zq4Xo_J4QaPYTfrfRcFExtRZJpm0myGctJaCuChaahHQGQmgRntXpNHIiI1On8oKFl9MQfgsI_g5Iaz_erCAq1V3WiNr8VNL3bAGruLxkx0sDvS-wUA3Zbe2PZ18xParssi4SNCrzPLV1RX-W1-6FE2YdB5aZrYsUzjeRZ9OXJ6HCdhAD_mwbxSaUcwpSqnZhkb2b_LjkC4Fgz-rEpVqRGdzKvonJI8BWlsBNEj5kfqmVfIU4',
                'https://lh3.googleusercontent.com/aida-public/AB6AXuBJYOn0hNIcycdlenEgCt5hkMmMyV5D_9S7JxpywhFbp5O82Hl9x88UqsjWxJvIDdrf-pE-D5_PJx23Zzss1KA58oIvEs44JCRe3w_IJ3oTr8hK7QSY-Sf5Md7K76c7P7m0rXvszZr1GnvNGx9Iy2CWeVX-iKIDDtZZ5jMh4stEIKp38522snxC3mxUgRrurPt05jXCHxmlu31QPrj8LlafPv_isObCulnkPWB6dDJ6Z9VEVAkBhb7je711bQVrAg-Wot0LRTnfb-9L'
            ]
        }
    }

    // Default to Kedarnath if ID not found, but try to find by ID
    const temple = templeData[id] || templeData.kedarnath

    return (
        <div className="min-h-screen bg-[#f6f8f6] text-[#0d1b0d]">
            {/* Hero Section */}
            <section className="w-full relative h-[400px] md:h-[500px] bg-gray-200 overflow-hidden group">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${temple.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#102210]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 lg:px-40 pb-10">
                    <div className="max-w-7xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-white text-xs font-bold uppercase tracking-wider mb-4">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            Open Now
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-2 drop-shadow-lg">{temple.name}</h1>
                        <div className="flex items-center gap-2 text-gray-200">
                            <span className="material-symbols-outlined text-primary">location_on</span>
                            <span className="text-lg font-medium">{temple.location}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Split */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="flex flex-col lg:flex-row gap-10">
                    {/* LEFT COLUMN (Content) */}
                    <div className="flex-1 flex flex-col gap-10">
                        {/* Quick Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="flex flex-col p-4 rounded-xl bg-white border border-[#e7f3e7] shadow-sm">
                                <div className="mb-2 text-primary">
                                    <span className="material-symbols-outlined text-[28px]">schedule</span>
                                </div>
                                <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Darshan Timings</span>
                                <span className="text-base font-bold mt-1">{temple.timings}</span>
                            </div>
                            <div className="flex flex-col p-4 rounded-xl bg-white border border-[#e7f3e7] shadow-sm">
                                <div className="mb-2 text-primary">
                                    <span className="material-symbols-outlined text-[28px]">calendar_month</span>
                                </div>
                                <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Best Time</span>
                                <span className="text-base font-bold mt-1">{temple.bestTime}</span>
                            </div>
                            <div className="flex flex-col p-4 rounded-xl bg-white border border-[#e7f3e7] shadow-sm col-span-2 md:col-span-1">
                                <div className="mb-2 text-primary">
                                    <span className="material-symbols-outlined text-[28px]">payments</span>
                                </div>
                                <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Entry Fee</span>
                                <span className="text-base font-bold mt-1">{temple.entryFee}</span>
                            </div>
                        </div>

                        {/* About Section */}
                        <section>
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">menu_book</span>
                                About the Temple
                            </h2>
                            <div className="prose max-w-none text-gray-600 leading-relaxed text-lg">
                                {temple.description.map((desc, i) => (
                                    <p key={i} className="mb-4">{desc}</p>
                                ))}
                            </div>
                        </section>

                        {/* Highlights Section */}
                        <section className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                            <h2 className="text-xl font-bold mb-6">Key Highlights</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                {temple.highlights.map((highlight, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="mt-1 min-w-5 size-5 rounded-full bg-primary flex items-center justify-center text-[#0d1b0d]">
                                            <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                                        </div>
                                        <span className="text-base font-medium">{highlight}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Gallery */}
                        <section>
                            <h2 className="text-2xl font-bold mb-4">Temple Gallery</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-64 md:h-48">
                                {temple.gallery.map((img, i) => (
                                    <div key={i} className={`${i === 0 ? 'col-span-2 row-span-2 md:col-span-2 md:row-span-1' : ''} h-full rounded-xl overflow-hidden relative group cursor-pointer`}>
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                            style={{ backgroundImage: `url('${img}')` }}
                                        ></div>
                                        {i === temple.gallery.length - 1 && (
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="text-white font-bold text-sm">View All</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT COLUMN (Sticky Enquiry) */}
                    <aside className="w-full lg:w-[380px] relative">
                        <div className="sticky top-24 flex flex-col gap-6">
                            {/* Enquiry Card */}
                            <div className="bg-white border border-[#e7f3e7] rounded-2xl p-6 shadow-xl shadow-gray-200/50">
                                <div className="flex flex-col gap-1 mb-6">
                                    <h3 className="text-xl font-bold">Plan your Visit</h3>
                                    <p className="text-sm text-gray-500">Get assistance for darshan, stay, and travel.</p>
                                </div>
                                <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                                    <div className="relative">
                                        <label className="sr-only">Message</label>
                                        <textarea
                                            className="w-full bg-[#f6f8f6] border border-[#e7f3e7] rounded-xl p-3 text-sm min-h-[100px] resize-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                            readOnly
                                            value={`Hi, I'm interested in visiting ${temple.name}. Please share details about upcoming packages and availability.`}
                                        />
                                    </div>
                                    <a
                                        href="https://wa.me/919876543210"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full bg-primary hover:bg-[#0fd60f] text-[#0d1b0d] font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
                                    >
                                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                                        Enquire on WhatsApp
                                    </a>
                                    <button className="w-full bg-transparent hover:bg-gray-100 border border-gray-300 text-[#0d1b0d] font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                                        View Packages
                                    </button>
                                </form>
                                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    We typically reply within 10 minutes
                                </div>
                            </div>

                            {/* Mini Help Card */}
                            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 flex items-start gap-3">
                                <div className="text-blue-600">
                                    <span className="material-symbols-outlined">info</span>
                                </div>
                                <div className="text-sm text-blue-900">
                                    <strong>Travel Advisory:</strong> Heavy rainfall expected next week. Please check weather updates before planning your trek.
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    )
}

export default TempleDetailsPage
