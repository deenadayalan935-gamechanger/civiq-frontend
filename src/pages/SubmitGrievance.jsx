import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitGrievance } from "../api/grievanceApi";

const CATEGORIES = [
    { code: "ROAD_DAMAGE", label: "Road Damage" },
    { code: "STREET_LIGHT", label: "Street Light" },
    { code: "WATER_ISSUE", label: "Water Issue" },
    { code: "BUS_SHELTER", label: "Bus Shelter" },
    { code: "GARBAGE", label: "Garbage" },
    { code: "DRAINAGE", label: "Drainage" },
    { code: "PARK_MAINTENANCE", label: "Park Maintenance" },
    { code: "OTHER", label: "Other" },
];

const SubmitGrievance = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        categoryCode: "",
        latitude: "",
        longitude: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [locating, setLocating] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGetLocation = () => {
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setFormData({
                    ...formData,
                    latitude: position.coords.latitude.toString(),
                    longitude: position.coords.longitude.toString()
                });
                setLocating(false);
            },
            () => {
                setError("Could not get location. Please allow location access.");
                setLocating(false);
            }
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.title || !formData.categoryCode ||
            !formData.latitude || !formData.longitude) {
            setError("Please fill all required fields and get your location.");
            return;
        }

        setLoading(true);
        try {
            await submitGrievance({
                ...formData,
                latitude: parseFloat(formData.latitude),
                longitude: parseFloat(formData.longitude)
            });
            navigate("/my-grievances");
        } catch {
            setError("Failed to submit grievance. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.navbar}>
                <h1 style={styles.logo}>CIVIQ</h1>
                <button
                    style={styles.backBtn}
                    onClick={() => navigate("/my-grievances")}
                >
                    ← Back
                </button>
            </div>

            <div style={styles.content}>
                <div style={styles.card}>
                    <h2 style={styles.title}>Submit a Grievance</h2>
                    <p style={styles.subtitle}>
                        Report a civic issue in your area
                    </p>

                    {error && <p style={styles.error}>{error}</p>}

                    <div style={styles.form}>
                        <label style={styles.label}>Title *</label>
                        <input
                            style={styles.input}
                            type="text"
                            name="title"
                            placeholder="e.g. Large pothole on main road"
                            value={formData.title}
                            onChange={handleChange}
                        />

                        <label style={styles.label}>Category *</label>
                        <select
                            style={styles.input}
                            name="categoryCode"
                            value={formData.categoryCode}
                            onChange={handleChange}
                        >
                            <option value="">Select a category</option>
                            {CATEGORIES.map((cat) => (
                                <option key={cat.code} value={cat.code}>
                                    {cat.label}
                                </option>
                            ))}
                        </select>

                        <label style={styles.label}>Description</label>
                        <textarea
                            style={styles.textarea}
                            name="description"
                            placeholder="Describe the issue in detail..."
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                        />

                        <label style={styles.label}>Location *</label>
                        <button
                            style={styles.locationBtn}
                            onClick={handleGetLocation}
                            disabled={locating}
                        >
                            {locating ? "Getting location..." : "📍 Get My Location"}
                        </button>

                        {formData.latitude && (
                            <p style={styles.locationText}>
                                ✅ Location captured: {parseFloat(formData.latitude).toFixed(4)},
                                {parseFloat(formData.longitude).toFixed(4)}
                            </p>
                        )}

                        <button
                            style={styles.submitBtn}
                            onClick={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? "Submitting..." : "Submit Grievance"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { minHeight: "100vh", backgroundColor: "#f0f2f5" },
    navbar: {
        display: "flex", justifyContent: "space-between",
        alignItems: "center", padding: "16px 32px",
        backgroundColor: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },
    logo: { color: "#1a73e8", fontSize: "24px", fontWeight: "bold" },
    backBtn: {
        padding: "8px 16px", backgroundColor: "transparent",
        border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer"
    },
    content: {
        display: "flex", justifyContent: "center",
        padding: "40px 20px"
    },
    card: {
        backgroundColor: "white", borderRadius: "12px",
        padding: "40px", width: "100%", maxWidth: "560px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
    },
    title: { fontSize: "24px", fontWeight: "bold", marginBottom: "8px" },
    subtitle: { color: "#666", marginBottom: "24px" },
    error: { color: "red", marginBottom: "16px", fontSize: "14px" },
    form: { display: "flex", flexDirection: "column", gap: "12px" },
    label: { fontSize: "14px", fontWeight: "600", color: "#333" },
    input: {
        padding: "12px", borderRadius: "8px",
        border: "1px solid #ddd", fontSize: "14px", outline: "none"
    },
    textarea: {
        padding: "12px", borderRadius: "8px",
        border: "1px solid #ddd", fontSize: "14px",
        outline: "none", resize: "vertical"
    },
    locationBtn: {
        padding: "12px", backgroundColor: "#f0f2f5",
        border: "1px solid #ddd", borderRadius: "8px",
        cursor: "pointer", fontSize: "14px", fontWeight: "600"
    },
    locationText: { fontSize: "13px", color: "#10b981" },
    submitBtn: {
        padding: "14px", backgroundColor: "#1a73e8",
        color: "white", border: "none", borderRadius: "8px",
        fontSize: "16px", cursor: "pointer", fontWeight: "bold",
        marginTop: "8px"
    }
};

export default SubmitGrievance;