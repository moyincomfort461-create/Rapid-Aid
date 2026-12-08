import { useState } from "react";
import {
  FiActivity,
  FiPhoneCall,
  FiMapPin,
  FiClock,
  FiMenu,
  FiX,
  FiArrowRight,
  FiShield,
  FiHeart,
  FiTruck,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import LocationPicker from "./components/LocationPicker";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [requests, setRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("mediRescueRequests")) || [];
    } catch {
      return [];
    }
  });
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    emergency: "Medical Emergency",
    description: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      ...formData,
      id: "MR-" + Date.now(),
      date: new Date().toLocaleString(),
      status: "Pending",
    };

    const updatedRequests = [...requests, newRequest];

    setRequests(updatedRequests);

    localStorage.setItem(
      "mediRescueRequests",
      JSON.stringify(updatedRequests)
    );

    setSubmitted(true);
  };
  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      location: "",
      emergency: "Medical Emergency",
      description: "",
    });
  };

  const services = [
    {
      icon: <FiTruck />,
      title: "Emergency Ambulance",
      description: "Request emergency ambulance assistance through our online request form.",
    },
    {
      icon: <FiHeart />,
      title: "Patient Care",
      description: "Support for patients who need urgent medical transportation.",
    },
    {
      icon: <FiShield />,
      title: "Reliable Response",
      description: "A simple way to submit your emergency information for follow-up.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <a href="#home" className="flex items-center gap-2">
            <div className="bg-red-600 p-2 rounded-xl text-white">
              <FiActivity size={25} />
            </div>
            <div>
              <h1 className="font-black text-xl text-slate-900">
                Medi<span className="text-red-600">Rescue</span>
              </h1>
              <p className="text-xs text-slate-500">Emergency Ambulance System</p>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a href="#home" className="hover:text-red-600">Home</a>
            <a href="#services" className="hover:text-red-600">Services</a>
            <a href="#about" className="hover:text-red-600">About Us</a>
            <a href="#contact" className="hover:text-red-600">Contact</a>
          </div>

          <a
            href="#request"
            className="hidden md:flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-lg font-bold hover:bg-red-700"
          >
            Request Ambulance <FiArrowRight />
          </a>

          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-4 font-medium">
            <a onClick={() => setMenuOpen(false)} href="#home">Home</a>
            <a onClick={() => setMenuOpen(false)} href="#services">Services</a>
            <a onClick={() => setMenuOpen(false)} href="#about">About Us</a>
            <a onClick={() => setMenuOpen(false)} href="#contact">Contact</a>
            <a onClick={() => setMenuOpen(false)} href="#request" className="text-red-600 font-bold">Request Ambulance</a>
          </div>
        )}
      </nav>


      <section id="home" className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-flex items-center gap-2 bg-red-500/20 text-red-300 px-4 py-2 rounded-full text-sm mb-6">
              <FiActivity /> Emergency Medical Assistance
            </span>

            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
              Every Second
              <span className="text-red-500"> Counts.</span>
              <br />
              Every Life Matters.
            </h2>

            <p className="text-slate-300 text-lg leading-8 mb-8">
              MediRescue provides a simple platform for submitting
              emergency ambulance requests and patient information
              when urgent medical assistance is needed.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#request"
                className="bg-red-600 hover:bg-red-700 px-7 py-4 rounded-xl font-bold flex items-center gap-3"
              >
                Request Ambulance <FiArrowRight />
              </a>

              <a
                href="#services"
                className="border border-slate-500 hover:bg-slate-800 px-7 py-4 rounded-xl font-bold"
              >
                Explore Services
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-green-400" /> Simple Request
              </span>
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-green-400" /> Easy Access
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 bg-red-600/20 rounded-3xl blur-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1000&q=85"
              alt="Emergency ambulance vehicle"
              className="relative rounded-3xl w-full h-[350px] md:h-[480px] object-cover shadow-2xl"
            />

            <div className="absolute bottom-5 left-5 right-5 bg-white text-slate-900 p-5 rounded-xl flex items-center gap-4 shadow-xl">
              <div className="bg-red-100 text-red-600 p-3 rounded-full">
                <FiHeart size={25} />
              </div>
              <div>
                <h3 className="font-bold">Your Health Matters</h3>
                <p className="text-sm text-slate-500">Making emergency requests easier.</p>
              </div>
            </div>
          </div>

        </div>
      </section>


      <section className="max-w-7xl mx-auto px-6 -mt-1">
        <div className="grid sm:grid-cols-3 gap-5 py-10">

          <div className="flex items-center gap-4 p-6 rounded-xl bg-red-50">
            <FiClock className="text-red-600 text-3xl" />
            <div>
              <h3 className="font-bold">Urgent Requests</h3>
              <p className="text-sm text-slate-500">Submit emergency details</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-6 rounded-xl bg-blue-50">
            <FiMapPin className="text-blue-600 text-3xl" />
            <div>
              <h3 className="font-bold">Pickup Location</h3>
              <p className="text-sm text-slate-500">Provide your location</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-6 rounded-xl bg-green-50">
            <FiPhoneCall className="text-green-600 text-3xl" />
            <div>
              <h3 className="font-bold">Contact Details</h3>
              <p className="text-sm text-slate-500">Provide a phone number</p>
            </div>
          </div>

        </div>
      </section>


      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <p className="text-red-600 font-bold uppercase tracking-widest text-sm">
              What We Offer
            </p>
            <h2 className="text-3xl md:text-4xl font-black mt-3">
              Our Emergency Services
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Designed to make requesting emergency medical transportation
              simple and accessible.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition">
                <div className="bg-red-100 text-red-600 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6">
                  {service.icon}
                </div>
                <h3 className="font-bold text-xl mb-3">{service.title}</h3>
                <p className="text-slate-500 leading-7">{service.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-red-600 font-bold uppercase tracking-widest text-sm">
              About MediRescue
            </p>
            <h2 className="text-3xl md:text-4xl font-black mt-4 mb-6">
              Technology That Supports Emergency Care
            </h2>
            <p className="text-slate-500 leading-8 mb-5">
              MediRescue is an emergency ambulance request application
              designed to simplify the process of submitting patient
              information and emergency location details.
            </p>
            <p className="text-slate-500 leading-8 mb-7">
              Our goal is to demonstrate how technology can support
              communication and access to emergency medical services.
            </p>

            <a href="#request" className="inline-flex items-center gap-2 bg-slate-950 text-white px-6 py-4 rounded-xl font-bold hover:bg-red-600">
              Make a Request <FiArrowRight />
            </a>
          </div>

          <div className="bg-red-50 rounded-3xl p-10">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <FiActivity className="text-red-600 text-5xl mb-6" />
              <h3 className="text-2xl font-black mb-4">Our Mission</h3>
              <p className="text-slate-500 leading-8">
                To create a user-friendly digital platform that helps
                people communicate their emergency transportation
                needs through a structured request system.
              </p>
            </div>
          </div>

        </div>
      </section>


      <section id="request" className="py-20 bg-slate-950 text-white">
        <div className="max-w-4xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="text-red-400 font-bold uppercase tracking-widest text-sm">
              Ambulance Request
            </p>
            <h2 className="text-3xl md:text-4xl font-black mt-3">
              Request Emergency Assistance
            </h2>
            <p className="text-slate-400 mt-4">
              Complete the form below with accurate information.
            </p>
          </div>

          <div className="bg-white text-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl">

            {submitted ? (
              <div className="text-center py-10">
                <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-5" />
                <h3 className="text-2xl font-black mb-3">Request Submitted!</h3>
                <p className="text-slate-500 mb-7">
                  Your request has been recorded in this demonstration.
                  No ambulance has actually been dispatched.
                </p>
                <button
                  onClick={resetForm}
                  className="bg-red-600 text-white px-7 py-3 rounded-xl font-bold hover:bg-red-700"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">

               

                <div className="grid md:grid-cols-2 gap-6">

                  <div>
                    <label className="block font-bold mb-2">Patient's Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      required
                      className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      required
                      className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-red-500"
                    />
                  </div>

                </div>

                <div>
                  <label className="block font-bold mb-2">Pickup Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter your current location"
                    required
                    className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-red-500"
                  />
                </div>
                <div className="mt-6">
                  <label className="block font-bold mb-3">
                    Select Your Exact Location
                  </label>

                  <LocationPicker
                    onLocationSelect={(coordinates) => {
                      setFormData((prev) => ({
                        ...prev,
                        latitude: coordinates[0],
                        longitude: coordinates[1],
                      }));
                    }}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-2">Type of Emergency</label>
                  <select
                    name="emergency"
                    value={formData.emergency}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-red-500 bg-white"
                  >
                    <option>Medical Emergency</option>
                    <option>Road Accident</option>
                    <option>Pregnancy / Labour</option>
                    <option>Severe Injury</option>
                    <option>Other Emergency</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-2">Emergency Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Briefly describe the emergency..."
                    rows="4"
                    required
                    className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-red-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-red-700 transition flex items-center justify-center gap-3"
                >
                  Submit Ambulance Request <FiArrowRight />
                </button>

              </form>
            )}
          </div>
        </div>
      </section>

      {/* ADMIN DASHBOARD */}
      <section id="admin" className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-black text-gray-800 mb-6">
            Admin Dashboard
          </h2>
          <p className="text-red-600 font-bold">DASHBOARD IS WORKING!</p>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-bold mb-4">
              Ambulance Requests
            </h3>

            <p className="text-gray-600">
              Total Requests: {requests.length}
            </p>

            {requests.map((request) => (
              <div key={request.id} className="border rounded-lg p-4 mt-4">
                <p><strong>Name:</strong> {request.name}</p>
                <p><strong>Phone:</strong> {request.phone}</p>
                <p><strong>Pickup:</strong> {request.location}</p>
                <p><strong>Latitude:</strong> {request.latitude || "Not selected"}</p>
                <p><strong>Longitude:</strong> {request.longitude || "Not selected"}</p>
                {request.latitude && request.longitude && (
                  <a
                    href={`https://www.google.com/maps?q=${request.latitude},${request.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline font-bold"
                  >
                    View Location on Google Maps
                  </a>
                )}
                <p><strong>Emergency:</strong> {request.emergencyType}</p>
                <p><strong>Status:</strong> {request.status}</p>
                <select
                  value={request.status}
                  onChange={(e) => {
                    const updatedRequests = requests.map((r) =>
                      r.id === request.id
                        ? { ...r, status: e.target.value }
                        : r
                    );

                    setRequests(updatedRequests);
                    localStorage.setItem(
                      "mediRescueRequests",
                      JSON.stringify(updatedRequests)
                    );
                  }}
                  className="border rounded-lg p-2 mt-2"
                >
                  <option value="Pending">Pending</option>
                  <option value="Ambulance Assigned">Ambulance Assigned</option>
                  <option value="On the Way">On the Way</option>
                  <option value="Completed">Completed</option>
                </select>
                <button
                  onClick={() => {
                    const updatedRequests = requests.filter(
                      (r) => r.id !== request.id
                    );

                    setRequests(updatedRequests);
                    localStorage.setItem(     
                      "mediRescueRequests",
                      JSON.stringify(updatedRequests)
                    );
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg mt-3"
                >
                  Delete Request
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black mb-4">Need Emergency Assistance?</h2>
          <p className="text-slate-500 mb-6">
            This prototype demonstrates an online ambulance request interface.
          </p>
          <a href="#request" className="inline-flex items-center gap-2 bg-red-600 text-white px-7 py-4 rounded-xl font-bold">
            Go to Request Form <FiArrowRight />
          </a>
        </div>
      </section>


      <footer className="bg-slate-950 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-5">

          <div className="flex items-center gap-3">
            <FiActivity className="text-red-500 text-3xl" />
            <div>
              <h3 className="font-black text-xl">MediRescue</h3>
              <p className="text-slate-400 text-xs">Emergency Ambulance System</p>
            </div>
          </div>

          <p className="text-slate-400 text-sm text-center">
            © {new Date().getFullYear()} MediRescue. Student Project.
          </p>

          <a href="#home" className="text-red-400 font-bold hover:text-white">
            Back to Top ↑
          </a>

        </div>
      </footer>

    </div>
  );
}

export default App;