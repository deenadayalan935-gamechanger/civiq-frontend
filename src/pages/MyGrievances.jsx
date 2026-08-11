import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getMyGrievances } from "../api/grievanceApi";

const MyGrievances = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [grievances, setGrievances] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
    const fetchGrievances = async () => {
        try {
            const data = await getMyGrievances();
            setGrievances(data);
        } catch {
            setError("Failed to load grievances.");
        } finally {
            setLoading(false);
        }
    };

    fetchGrievances();
}, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "SUBMITTED": return "#f59e0b";
            case "ASSIGNED": return "#3b82f6";
            case "IN_PROGRESS": return "#8b5cf6";
            case "RESOLVED": return "#10b981";
            case "REOPENED": return "#ef4444";
            default: return "#6b7280";
        }
    };

    return (
        <div style={styles.container}>

            {/* Navbar */}
            <div style={styles.navbar}>
                <h1 style={styles.logo}>CIVIQ</h1>
                <div style={styles.navRight}>
                    <span style={styles.userEmail}>{user?.email}</span>
                    <button
                        style={styles.submitBtn}
                        onClick={() => navigate("/submit")}
                    >
                        + Submit Grievance
                    </button>
                    <button
                        style={styles.logoutBtn}
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Content */}
            <div style={styles.content}>
                <h2 style={styles.pageTitle}>My Grievances</h2>

                {loading && <p style={styles.message}>Loading...</p>}
                {error && <p style={styles.error}>{error}</p>}

                {!loading && grievances.length === 0 && (
                    <div style={styles.emptyState}>
                        <p>No grievances submitted yet.</p>
                        <button
                            style={styles.submitBtn}
                            onClick={() => navigate("/submit")}
                        >
                            Submit Your First Grievance
                        </button>
                    </div>
                )}

                <div style={styles.grid}>
                    {grievances.map((g) => (
                        <div key={g.id} style={styles.card}>
                            <div style={styles.cardHeader}>
                                <h3 style={styles.cardTitle}>{g.title}</h3>
                                <span style={{
                                    ...styles.statusBadge,
                                    backgroundColor: getStatusColor(g.currentStatus)
                                }}>
                                    {g.currentStatus}
                                </span>
                            </div>
                            <p style={styles.cardDesc}>{g.description}</p>
                            <div style={styles.cardFooter}>
                                <span style={styles.category}>
                                    {g.categoryCode}
                                </span>
                                <span style={styles.ward}>
                                    {g.wardName}
                                </span>
                            </div>
                            {g.aiSummary && (
                                <div style={styles.aiSummary}>
                                    <p style={styles.aiLabel}>AI Summary</p>
                                    <p style={styles.aiText}>{g.aiSummary}</p>
                                </div>
                            )}
                            <p style={styles.date}>
                                Submitted: {new Date(g.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    ))}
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
    navRight: { display: "flex", alignItems: "center", gap: "16px" },
    userEmail: { color: "#666", fontSize: "14px" },
    submitBtn: {
        padding: "8px 16px", backgroundColor: "#1a73e8",
        color: "white", border: "none", borderRadius: "8px",
        cursor: "pointer", fontWeight: "bold"
    },
    logoutBtn: {
        padding: "8px 16px", backgroundColor: "#ef4444",
        color: "white", border: "none", borderRadius: "8px",
        cursor: "pointer"
    },
    content: { padding: "32px" },
    pageTitle: { fontSize: "24px", fontWeight: "bold", marginBottom: "24px" },
    message: { textAlign: "center", color: "#666" },
    error: { textAlign: "center", color: "red" },
    emptyState: { textAlign: "center", padding: "60px", color: "#666" },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "20px"
    },
    card: {
        backgroundColor: "white", borderRadius: "12px",
        padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    },
    cardHeader: {
        display: "flex", justifyContent: "space-between",
        alignItems: "flex-start", marginBottom: "12px"
    },
    cardTitle: { fontSize: "16px", fontWeight: "bold", color: "#1a1a1a" },
    statusBadge: {
        padding: "4px 10px", borderRadius: "20px",
        color: "white", fontSize: "11px", fontWeight: "bold",
        whiteSpace: "nowrap"
    },
    cardDesc: { color: "#666", fontSize: "14px", marginBottom: "12px" },
    cardFooter: { display: "flex", gap: "8px", marginBottom: "12px" },
    category: {
        padding: "4px 8px", backgroundColor: "#e8f0fe",
        color: "#1a73e8", borderRadius: "6px", fontSize: "12px"
    },
    ward: {
        padding: "4px 8px", backgroundColor: "#f0fdf4",
        color: "#10b981", borderRadius: "6px", fontSize: "12px"
    },
    aiSummary: {
        backgroundColor: "#f8f9fa", borderRadius: "8px",
        padding: "12px", marginBottom: "12px"
    },
    aiLabel: {
        fontSize: "11px", fontWeight: "bold",
        color: "#1a73e8", marginBottom: "4px"
    },
    aiText: { fontSize: "13px", color: "#444" },
    date: { fontSize: "12px", color: "#999" }
};

export default MyGrievances;