import { Link } from 'react-router-dom'

const NotFoundPage = () => {
    return (
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center p-4">
            <div className="max-w-lg w-full text-center">
                {/* Illustration */}
                <div className="relative w-full max-w-md mx-auto aspect-video rounded-xl overflow-hidden shadow-2xl shadow-primary/10 mb-8">
                    <img
                        src="https://images.unsplash.com/photo-1518459031867-a89b944bffe4?w=800&q=80"
                        alt="Misty path"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-light via-transparent to-transparent opacity-50" />
                </div>

                {/* Badge */}
                <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wide mb-4">
                    404 Error
                </div>

                {/* Heading */}
                <h1 className="text-3xl md:text-5xl font-bold text-text-main mb-4">
                    The Path Has Ended Here
                </h1>

                {/* Description */}
                <p className="text-text-muted text-lg mb-8 max-w-md mx-auto">
                    It seems you have wandered off the map. This destination is not available, but your spiritual journey continues elsewhere.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/"
                        className="btn-primary inline-flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined">home</span>
                        Return Home
                    </Link>
                    <Link
                        to="/packages"
                        className="btn-secondary inline-flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined">map</span>
                        View Packages
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default NotFoundPage
