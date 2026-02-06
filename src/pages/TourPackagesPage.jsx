import { useState } from 'react'
import { Link } from 'react-router-dom'

const TourPackagesPage = () => {
    const [priceRange, setPriceRange] = useState([5000, 100000])
    const [selectedDurations, setSelectedDurations] = useState([])
    const [selectedRegion, setSelectedRegion] = useState('All')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 6

    const packages = [
        {
            id: 'varanasi-prayagraj',
            name: 'Varanasi & Prayagraj Divine Tour',
            duration: '4 Days',
            durationDays: 4,
            region: 'North India',
            rating: 4.9,
            badge: 'Bestseller',
            price: 24999,
            features: ['Exclusive Ganga Aarti Seating', 'VIP Darshan Assistance', 'Private Boat Ride'],
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByNwQua26MpJ7CXo_IIH9j_wwDiyX1fO-FMqhd7QgEm_Ki81oZHShVLf2cO5F5uVbud5UNokSkO7R56FTN-VEhP95PJIpTwMwIC3K8NZSNo_J4j8DILuQsIclMvNMLwRNLqJtG-07SnygXh6NfeK4jAyLXNEv7cUs5fGnm4ioyo-ROU7MfNB7Sdc5DzrMs6WFt637NBIzHko_6O9KA54euhJov5Zg6RwHp0haL-u84WfYr0BwwDphwWBDOCkOpFHeHENW6bqFIJkyl'
        },
        {
            id: 'chardham',
            name: 'Chardham Yatra 2024',
            duration: '12 Days',
            durationDays: 12,
            region: 'Himalayas',
            rating: 4.8,
            badge: null,
            price: 85000,
            features: ['All Meals Included', 'Helicopter Options Available', 'Premium Hotel Stay'],
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJXHdvxhd-qVw2f5uN0Ig9P244YFLt5xByuzOdYs5D5Y0vzbM_SSvuk5IAb16PLRN8gzIx3xuG-5DmcIbhDt7wLtv8nV-bbUwqqJ4eEjt90SUgyMrbEXPPPgRH41Cpl7jtCEfoU1tVo-rQFJYaYr8zWP8E3u9nNGP0k1cJkmYZGRfHc6hct5Vvm4jICRjQzBO9j_UxkFcUtSRRMHzPqnSgqf573bdalKtcCcjjm07yi-0x51eO3jLsRLGkbm33WoqLz-5_zRutGH3w'
        },
        {
            id: 'rameshwaram-madurai',
            name: 'Rameshwaram & Madurai',
            duration: '5 Days',
            durationDays: 5,
            region: 'South India',
            rating: 4.7,
            badge: null,
            price: 32000,
            features: ['22 Wells Bath Ritual', 'Meenakshi Temple Visit', 'AC Coach Transfers'],
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlzM4kllMZzqhkWeAbrkoudnqu9f3fxfu0AeGLeYq5oXys6jA9YJo2NPBV5fvauu9VZOls1bOhhJK3Qj303Cy7O5to8gt2xPtfRTW52oF0CFz3TGfRhlIVmsb5pxoTlR3SmeS9_aIWuSedmZy5Z1u6LHGvqYxQOw-U_nOtkyJJ7x-CIumgZlKDhGDZwaOq8eMNijUDigkGm8Pt33hBq79qTnhgziR1O6uUVZfAQI4N_MFDfJw-HJrLEFFMJGwr7NLMBXQWsvXeOFGL'
        },
        {
            id: 'golden-temple',
            name: 'Golden Temple & Punjab',
            duration: '3 Days',
            durationDays: 3,
            region: 'North India',
            rating: 5.0,
            badge: 'Trending',
            badgeColor: 'purple',
            price: 18500,
            features: ['Langar Seva Experience', 'Wagah Border Ceremony', 'Heritage Walk'],
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBegf75x3SiCUOJTyuWJ-FGCxKYOriq3FzCBiLQqH3zb5XZqk7Qh8d-Sw9MNylFPTBcl4FFhTHMPr7GW_6kT_2DzbXz8GRtpRRiw3Llyrgg12_FhdSx29Vkcl3_nOdTzfSnutGH-UzhRzkOABvAHijSG1zx5_aTBwhACC7cQDkTkqrZ9HRNtqae0Zuiczx4f1zwt5LNc4qYPVxy0szJMSPQV5J5qwiJpsFTdphX6sDmEAab4_ThuHhNkEst6kVZthfF3IE7iS3K1D08'
        },
        {
            id: 'tirupati',
            name: 'Tirupati Special Darshan',
            duration: '2 Days',
            durationDays: 2,
            region: 'South India',
            rating: 4.9,
            badge: null,
            price: 12500,
            features: ['Sheeghra Darshan Tickets', 'Accommodation Included', 'Laddu Prasadam'],
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCiPKt23JDF2PXQJ2FQUwyu9_JlJL2m3u9Ece9ZAhoBCLvxr7K0_ocN59S7z9VYbhx7_7bD5H5e59vCtt8a-zVEJInk-uOGprPTtszYV6abYTk4XTQdRBwsQ3enUqbyvOBiB-kWpwz3zAdfG4Ns6PY77pHcDu1t_9RFvOTx3BtsqcyWa6UvHHjma0Rv7LErSzaR7LxtIMhJZhp6zu8FhmHTM17rat6RzMntTbvxLHXHoCgQZlnZQC8OhL_tcybNtwDAbAci7dRDluT'
        },
        {
            id: 'puri-jagannath',
            name: 'Puri Jagannath Yatra',
            duration: '4 Days',
            durationDays: 4,
            region: 'East India',
            rating: 4.6,
            badge: null,
            price: 21000,
            features: ['Mahaprasad Lunch', 'Konark Sun Temple Tour', 'Beach Side Resort'],
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRpD_8UNasXVonAgnz0tFBZp3yVE7Cu78WZyNFth9ejZtQuV9BnFN9ak3Pxu_OBV4ZYlQtoUJ_CgJ2-35oOYghkHaA8uIMFzm-luMX3Mcdf3B7lRGXtJVmyF8q7aqcpI9S5v_rNnqoTmw1kUMUiOZXlxSUWpNaxAxs_upBC4lL8ZZ14d52s27iBQEMQOt6MRh6LJwXok6EQsxFF20uPm8WE7dZ3PcHdgTiBBT5d9T1krGN4S2azg9rkMvQ8gJGGIJXdqvITDK_7Ghk'
        }
    ]

    const regions = ['All', 'North India', 'South India', 'Himalayas', 'East India']
    const durationOptions = [
        { label: '1-3 Days (Short Trip)', min: 1, max: 3 },
        { label: '4-7 Days (Standard)', min: 4, max: 7 },
        { label: '8+ Days (Extended)', min: 8, max: 20 }
    ]

    const toggleDuration = (label) => {
        setSelectedDurations(prev =>
            prev.includes(label)
                ? prev.filter(d => d !== label)
                : [...prev, label]
        )
        setCurrentPage(1)
    }

    const filteredPackages = packages.filter(pkg => {
        // Price Filter
        if (pkg.price < priceRange[0] || pkg.price > priceRange[1]) return false

        // Region Filter
        if (selectedRegion !== 'All' && pkg.region !== selectedRegion) return false

        // Duration Filter
        if (selectedDurations.length > 0) {
            const matchesDuration = selectedDurations.some(label => {
                const option = durationOptions.find(opt => opt.label === label)
                return pkg.durationDays >= option.min && pkg.durationDays <= option.max
            })
            if (!matchesDuration) return false
        }

        return true
    })

    const totalPages = Math.ceil(filteredPackages.length / itemsPerPage)
    const paginatedPackages = filteredPackages.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

    return (
        <div className="min-h-screen bg-[#f6f8f6]">
            {/* Header */}
            <main className="flex-grow flex justify-center w-full px-4 md:px-10 py-8">
                <div className="max-w-[1280px] w-full flex flex-col gap-6">
                    {/* Title Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-[#e7f3e7]">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] text-[#0d1b0d]">Sacred Pilgrimages</h1>
                            <p className="text-[#4c9a4c] text-base font-normal">Discover serenity with our curated spiritual journeys.</p>
                        </div>
                        <div className="flex items-center">
                            <button className="flex h-10 items-center justify-center gap-x-2 rounded-lg bg-[#e7f3e7] px-4 hover:bg-[#dcecdc] transition-colors">
                                <p className="text-sm font-medium text-[#0d1b0d]">Sort by: Recommended</p>
                                <span className="material-symbols-outlined text-[20px]">expand_more</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8 mt-2">
                        {/* Sidebar Filters */}
                        <aside className="w-full lg:w-[280px] flex-shrink-0 space-y-8">
                            <div className="sticky top-24 space-y-8 bg-white p-6 rounded-xl border border-[#e7f3e7] shadow-sm">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold text-lg text-[#0d1b0d]">Filters</h3>
                                    <button
                                        onClick={() => {
                                            setPriceRange([5000, 100000])
                                            setSelectedDurations([])
                                            setSelectedRegion('All')
                                            setCurrentPage(1)
                                        }}
                                        className="text-primary text-sm font-medium hover:underline"
                                    >
                                        Reset
                                    </button>
                                </div>

                                {/* Budget Filter */}
                                <div className="space-y-4">
                                    <p className="text-base font-bold text-[#0d1b0d]">Budget</p>
                                    <div className="relative flex w-full flex-col items-start justify-between gap-3">
                                        <input
                                            type="range"
                                            min="5000"
                                            max="100000"
                                            step="5000"
                                            value={priceRange[1]}
                                            onChange={(e) => {
                                                setPriceRange([priceRange[0], parseInt(e.target.value)])
                                                setCurrentPage(1)
                                            }}
                                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                                        />
                                        <div className="flex justify-between w-full text-xs text-gray-500 font-medium">
                                            <span>₹{priceRange[0].toLocaleString()}</span>
                                            <span>₹{priceRange[1].toLocaleString()}+</span>
                                        </div>
                                    </div>
                                </div>

                                <hr className="border-[#e7f3e7]" />

                                {/* Duration Filter */}
                                <div className="space-y-3">
                                    <p className="text-base font-bold text-[#0d1b0d]">Duration</p>
                                    <div className="flex flex-col gap-2">
                                        {durationOptions.map((opt, i) => (
                                            <label key={i} className="flex items-center gap-3 cursor-pointer group">
                                                <div className="relative flex items-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedDurations.includes(opt.label)}
                                                        onChange={() => toggleDuration(opt.label)}
                                                        className="peer h-5 w-5 rounded border-2 border-[#cfe7cf] bg-transparent checked:bg-primary checked:border-primary focus:ring-0 cursor-pointer appearance-none"
                                                    />
                                                    <span className="material-symbols-outlined absolute text-black pointer-events-none opacity-0 peer-checked:opacity-100 text-[16px] left-[2px]">check</span>
                                                </div>
                                                <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">{opt.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <hr className="border-[#e7f3e7]" />

                                {/* Region Filter */}
                                <div className="space-y-3">
                                    <p className="text-base font-bold text-[#0d1b0d]">Region</p>
                                    <div className="flex flex-wrap gap-2">
                                        {regions.map((region) => (
                                            <button
                                                key={region}
                                                onClick={() => {
                                                    setSelectedRegion(region)
                                                    setCurrentPage(1)
                                                }}
                                                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${selectedRegion === region
                                                    ? 'bg-primary text-black'
                                                    : 'bg-[#e7f3e7] text-gray-700 hover:bg-[#dcecdc]'
                                                    }`}
                                            >
                                                {region}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Package Grid */}
                        <section className="flex-1">
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {paginatedPackages.length > 0 ? (
                                    paginatedPackages.map((pkg) => (
                                        <article key={pkg.id} className="flex flex-col bg-white rounded-xl overflow-hidden border border-[#e7f3e7] hover:shadow-lg transition-shadow group h-full">
                                            <div className="relative h-48 w-full overflow-hidden">
                                                <img alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={pkg.image} />
                                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-sm">
                                                    <span className="material-symbols-outlined text-amber-500 text-sm">star</span>
                                                    <span>{pkg.rating}</span>
                                                </div>
                                                {pkg.badge && (
                                                    <div className={`absolute top-3 left-3 px-2 py-1 rounded-md text-xs font-extrabold uppercase tracking-wide shadow-sm ${pkg.badgeColor === 'purple'
                                                        ? 'bg-purple-200 text-purple-900'
                                                        : 'bg-primary text-[#0d1b0d]'
                                                        }`}>
                                                        {pkg.badge}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-5 flex flex-col flex-grow">
                                                <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors text-[#0d1b0d] mb-2">{pkg.name}</h3>
                                                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                                                    <div className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-primary text-[18px]">schedule</span>
                                                        <span>{pkg.duration}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
                                                        <span>{pkg.region}</span>
                                                    </div>
                                                </div>
                                                <div className="space-y-2 mb-6">
                                                    {pkg.features.map((feat, i) => (
                                                        <div key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                                            <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check_circle</span>
                                                            <span className="leading-tight">{feat}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="mt-auto pt-4 border-t border-[#e7f3e7] flex items-center justify-between">
                                                    <div>
                                                        <p className="text-xs text-gray-500">Starting from</p>
                                                        <p className="text-xl font-bold text-primary">₹{pkg.price.toLocaleString()}</p>
                                                    </div>
                                                    <Link
                                                        to={`/packages/${pkg.id}`}
                                                        className="bg-[#e7f3e7] hover:bg-primary text-[#0d1b0d] px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                                                    >
                                                        View Package
                                                    </Link>
                                                </div>
                                            </div>
                                        </article>
                                    ))
                                ) : (
                                    <div className="col-span-full py-20 text-center">
                                        <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">search_off</span>
                                        <p className="text-xl text-gray-500">No packages found matching your filters.</p>
                                        <button
                                            onClick={() => {
                                                setPriceRange([5000, 100000])
                                                setSelectedDurations([])
                                                setSelectedRegion('All')
                                            }}
                                            className="mt-4 text-primary font-bold hover:underline"
                                        >
                                            Clear all filters
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex justify-center mt-10 gap-2">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="size-10 flex items-center justify-center rounded-lg border border-[#e7f3e7] text-gray-500 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <span className="material-symbols-outlined">chevron_left</span>
                                    </button>
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={`size-10 flex items-center justify-center rounded-lg transition-colors ${currentPage === i + 1
                                                    ? 'bg-primary text-[#0d1b0d] font-bold shadow-md shadow-primary/20'
                                                    : 'border border-[#e7f3e7] text-gray-500 hover:border-primary hover:text-primary'
                                                }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="size-10 flex items-center justify-center rounded-lg border border-[#e7f3e7] text-gray-500 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <span className="material-symbols-outlined">chevron_right</span>
                                    </button>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default TourPackagesPage
