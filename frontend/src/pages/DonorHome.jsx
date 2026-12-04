import { Link } from 'react-router-dom'
import Footer from '../common/Footer'

function DonorHome() {
    // Dummy data (baad mein backend se aayega)
    const stats = [
        { title: 'Total Donations', value: '5', icon: '🩸' },
        { title: 'Lives Saved', value: '15', icon: '❤️' },
        { title: 'Last Donation', value: '04 Sep 2026', icon: '📅' },
        { title: 'Next Eligible', value: '04 Dec 2026', icon: '✅' },
    ]

    const steps = [
        { title: 'Register', text: 'Create your donor account with your blood group and contact details.', icon: '📝' },
        { title: 'Find a Camp or Request', text: 'Pick a nearby blood donation camp or respond to a patient request.', icon: '🔍' },
        { title: 'Donate & Save Lives', text: 'Donate safely. One donation can help up to three people.', icon: '💉' },
    ]

    const camps = [
        { name: 'City Hospital Blood Camp', date: '10 Dec 2026', time: '9:00 AM - 3:00 PM' },
        { name: 'Community Hall Donation Drive', date: '15 Dec 2026', time: '10:00 AM - 4:00 PM' },
        { name: 'Red Cross Centre Camp', date: '22 Dec 2026', time: '9:00 AM - 1:00 PM' },
    ]

    const eligibility = [
        'Age between 18 and 65 years',
        'Weight at least 50 kg',
        'Hemoglobin level of 12.5 g/dL or more',
        'Feeling healthy, with no fever or infection',
        'At least 3 months since your last donation',
    ]

    return (
        <div className="bg-page">
            {/* ---------- Hero ---------- */}
            <section className="bg-primary text-on-primary">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <span className="inline-block bg-card text-primary text-sm font-semibold px-4 py-1 rounded-full animate-fade-down">
                            Welcome, Donor 👋
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-bold mt-4 leading-tight animate-fade-up [animation-delay:100ms]">
                            Your one donation can save up to 3 lives
                        </h1>
                        <p className="text-on-primary-soft mt-4 max-w-lg animate-fade-up [animation-delay:250ms]">
                            Join BloodLink and help patients in need find blood quickly. Every
                            drop counts.
                        </p>
                        <div className="flex flex-wrap gap-3 mt-6 animate-fade-up [animation-delay:400ms]">
                            <Link
                                to="/register"
                                className="bg-card text-primary font-semibold px-6 py-2.5 rounded-lg transition hover:-translate-y-0.5 active:scale-95"
                            >
                                Donate Now
                            </Link>
                            <a
                                href="#how-it-works"
                                className="border border-on-primary-soft text-on-primary font-semibold px-6 py-2.5 rounded-lg transition hover:-translate-y-0.5 active:scale-95"
                            >
                                Learn More
                            </a>
                        </div>
                    </div>

                    <div className="flex justify-center animate-fade-up [animation-delay:300ms]">
                        <div className="bg-card text-heading rounded-2xl shadow-lg p-8 text-center w-full max-w-xs">
                            <div className="text-7xl animate-float">🩸</div>
                            <p className="text-primary text-2xl font-bold mt-3">Be a Hero</p>
                            <p className="text-muted text-sm mt-1">Donate blood, share life</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------- Stats ---------- */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((item, index) => (
                        <div
                            key={item.title}
                            style={{ animationDelay: `${index * 100}ms` }}
                            className="bg-card rounded-xl shadow p-5 flex items-center justify-between transition hover:-translate-y-1 hover:shadow-lg animate-fade-up"
                        >
                            <div>
                                <p className="text-muted text-sm">{item.title}</p>
                                <p className="text-xl sm:text-2xl font-bold text-heading mt-1">{item.value}</p>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-page flex items-center justify-center text-2xl">
                                {item.icon}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ---------- How it works ---------- */}
            <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
                <h2 className="text-2xl sm:text-3xl font-bold text-heading text-center animate-fade-down">
                    How it works
                </h2>
                <p className="text-muted text-center mt-2 animate-fade-up">
                    Three simple steps to become a lifesaver
                </p>

                <div className="grid md:grid-cols-3 gap-6 mt-8">
                    {steps.map((step, index) => (
                        <div
                            key={step.title}
                            style={{ animationDelay: `${index * 150}ms` }}
                            className="bg-card rounded-xl shadow p-6 text-center transition hover:-translate-y-1 hover:shadow-lg animate-fade-up"
                        >
                            <div className="w-16 h-16 mx-auto rounded-full bg-page flex items-center justify-center text-3xl">
                                {step.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-heading mt-4">
                                {index + 1}. {step.title}
                            </h3>
                            <p className="text-muted text-sm mt-2">{step.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ---------- Upcoming camps ---------- */}
            <section className="bg-card">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
                    <h2 className="text-2xl sm:text-3xl font-bold text-heading text-center animate-fade-down">
                        Upcoming Blood Donation Camps
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6 mt-8">
                        {camps.map((camp, index) => (
                            <div
                                key={camp.name}
                                style={{ animationDelay: `${index * 150}ms` }}
                                className="bg-page rounded-xl p-6 transition hover:-translate-y-1 hover:shadow-lg animate-fade-up"
                            >
                                <h3 className="text-lg font-semibold text-heading">{camp.name}</h3>
                                <p className="text-primary font-medium mt-3">📅 {camp.date}</p>
                                <p className="text-muted text-sm mt-1">🕘 {camp.time}</p>
                                <button className="mt-4 w-full bg-primary hover:bg-primary-hover text-on-primary font-semibold py-2 rounded-lg transition active:scale-95">
                                    Book Slot
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Eligibility ---------- */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-2 gap-8 items-center">
                <div className="animate-fade-up">
                    <h2 className="text-2xl sm:text-3xl font-bold text-heading">Who can donate?</h2>
                    <p className="text-muted mt-2">
                        Check these basic points before you donate blood.
                    </p>
                    <ul className="mt-5 space-y-3">
                        {eligibility.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-label">
                                <span className="text-success font-bold">✓</span>
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-primary text-on-primary rounded-2xl shadow-lg p-8 text-center animate-fade-up [animation-delay:200ms]">
                    <h3 className="text-2xl font-bold">Ready to donate?</h3>
                    <p className="text-on-primary-soft mt-2">
                        Register now and become a part of the BloodLink family.
                    </p>
                    <Link
                        to="/register"
                        className="inline-block mt-5 bg-card text-primary font-semibold px-6 py-2.5 rounded-lg transition hover:-translate-y-0.5 active:scale-95"
                    >
                        Register as Donor
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default DonorHome