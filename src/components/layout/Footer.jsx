import { Link } from 'react-router-dom'
import synnectifyLogo from '../../assets/synnectify-logo.png'

const Footer = () => {
    return (
        <footer className="w-full border-t border-border-light bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="inline-flex items-center gap-2.5 bg-gray-900 rounded-full py-1.5 px-3 pr-4 shadow-md mb-4">
                            <img
                                src={synnectifyLogo}
                                alt="Synnectify Logo"
                                className="w-8 h-8 object-contain"
                            />
                            <div className="flex flex-col">
                                <h2 className="text-base font-bold text-white leading-tight">Synnectify</h2>
                                <span className="text-[10px] text-gray-400 font-medium -mt-0.5">Technologies</span>
                            </div>
                        </div>
                        <p className="text-text-muted text-sm max-w-md">
                            Embark on sacred journeys to India's most revered pilgrimage destinations. Experience spiritual awakening with our curated tours.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-text-main mb-4">Quick Links</h3>
                        <nav className="flex flex-col gap-2">
                            <Link to="/" className="text-sm text-text-muted hover:text-primary transition-colors">Home</Link>
                            <Link to="/packages" className="text-sm text-text-muted hover:text-primary transition-colors">Tour Packages</Link>
                            <Link to="/about" className="text-sm text-text-muted hover:text-primary transition-colors">About Us</Link>
                            <Link to="/contact" className="text-sm text-text-muted hover:text-primary transition-colors">Contact</Link>
                        </nav>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-bold text-text-main mb-4">Contact Us</h3>
                        <div className="flex flex-col gap-2 text-sm text-text-muted">
                            <p>108 Temple Road, Varanasi</p>
                            <p>Uttar Pradesh, India</p>
                            <p>+91 98765 43210</p>
                            <p>namaste@synnectify.com</p>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-border-light flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-text-muted">© 2024 Synnectify. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="#" className="text-xs text-text-muted hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link to="#" className="text-xs text-text-muted hover:text-primary transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
