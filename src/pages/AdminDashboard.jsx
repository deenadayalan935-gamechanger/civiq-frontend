import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getAllGrievances } from "../api/grievanceApi";

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [grievances, setGrievances] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("ALL");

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

    useEffect(() => {
        const fetchGrievances = async () => {
            try {
                const data = await getAllGrievances();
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

    const filtered = filter === "ALL"
        ? grievances
        : grievances.filter(g => g.currentStatus === filter);

    const stats = {
        total: grievances.length,
        submitted: grievances.filter(g => g.currentStatus === "SUBMITTED").length,
        inProgress: grievances.filter(g => g.currentStatus === "IN_PROGRESS").length,
        resolved: grievances.filter(g => g.currentStatus === "RESOLVED").length,
    };

    return (
        <div style={styles.container}>
            <div style={styles.navbar}>
                <h1 style={styles.logo}>CIVIQ Admin</h1>
                <div style={styles.navRight}>
                    <span style={styles.userEmail}>{user?.email}</span>
                    <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
                </div>
            </div>

            <div style={styles.content}>
                <h2 style={styles.pageTitle}>City Overview</h2>

                {/* Stats */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <p style={styles.statNumber}>{stats.total}</p>
                        <p style={styles.statLabel}>Total</p>
                    </div>
                    <div style={{ ...styles.statCard, borderTop: "4px solid #f59e0b" }}>
                        <p style={styles.statNumber}>{stats.submitted}</p>
                        <p style={styles.statLabel}>Pending</p>
                    </div>
                    <div style={{ ...styles.statCard, borderTop: "4px solid #8b5cf6" }}>
                        <p style={styles.statNumber}>{stats.inProgress}</p>
                        <p style={styles.statLabel}>In Progress</p>
                    </div>
                    <div style={{ ...styles.statCard, borderTop: "4px solid #10b981" }}>
                        <p style={styles.statNumber}>{stats.resolved}</p>
                        <p style={styles.statLabel}>Resolved</p>
                    </div>
                </div>

                {/* Filter */}
                <div style={styles.filterRow}>
                    {["ALL", "SUBMITTED", "ASSIGNED", "IN_PROGRESS", "RESOLVED", "REOPENED"].map(s => (
                        <button
                            key={s}
                            style={{
                                ...styles.filterBtn,
                                backgroundColor: filter === s ? "#1a73e8" : "#e8f0fe",
                                color: filter === s ? "white" : "#1a73e8"
                            }}
                            onClick={() => setFilter(s)}
                        >
                            {s}
                        </button>
                    ))}
                </div>

                {loading && <p style={styles.message}>Loading...</p>}
                {error && <p style={styles.error}>{error}</p>}

                {/* Grievances Table */}
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th style={styles.th}>Title</th>
                                <th style={styles.th}>Category</th>
                                <th style={styles.th}>Ward</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Upvotes</th>
                                <th style={styles.th}>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((g) => (
                                <tr key={g.id} style={styles.tableRow}>
                                    <td style={styles.td}>{g.title}</td>
                                    <td style={styles.td}>{g.categoryCode}</td>
                                    <td style={styles.td}>{g.wardName}</td>
                                    <td style={styles.td}>
                                        <span style={{
                                            ...styles.statusBadge,
                                            backgroundColor: getStatusColor(g.currentStatus)
                                        }}>
                                            {g.currentStatus}
                                        </span>
                                    </td>
                                    <td style={styles.td}>{g.upvoteCount}</td>
                                    <td style={styles.td}>
                                        {new Date(g.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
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
        backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },
    logo: { color: "#ef4444", fontSize: "24px", fontWeight: "bold" },
    navRight: { display: "flex", alignItems: "center", gap: "16px" },
    userEmail: { color: "#666", fontSize: "14px" },
    logoutBtn: {
        padding: "8px 16px", backgroundColor: "#ef4444",
        color: "white", border: "none", borderRadius: "8px", cursor: "pointer"
    },
    content: { padding: "32px" },
    pageTitle: { fontSize: "24px", fontWeight: "bold", marginBottom: "24px" },
    statsGrid: {
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        gap: "16px", marginBottom: "24px"
    },
    statCard: {
        backgroundColor: "white", borderRadius: "12px",
        padding: "20px", textAlign: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        borderTop: "4px solid #1a73e8"
    },
    statNumber: { fontSize: "32px", fontWeight: "bold", color: "#1a1a1a" },
    statLabel: { color: "#666", fontSize: "14px" },
    filterRow: { display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap" },
    filterBtn: {
        padding: "6px 14px", border: "none",
        borderRadius: "20px", cursor: "pointer",
        fontSize: "12px", fontWeight: "bold"
    },
    message: { textAlign: "center", color: "#666" },
    error: { textAlign: "center", color: "red" },
    tableWrapper: {
        backgroundColor: "white", borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)", overflow: "hidden"
    },
    table: { width: "100%", borderCollapse: "collapse" },
    tableHeader: { backgroundColor: "#f8f9fa" },
    th: {
        padding: "12px 16px", textAlign: "left",
        fontSize: "13px", fontWeight: "600", color: "#666"
    },
    tableRow: { borderTop: "1px solid #f0f0f0" },
    td: { padding: "12px 16px", fontSize: "14px", color: "#333" },
    statusBadge: {
        padding: "4px 10px", borderRadius: "20px",
        color: "white", fontSize: "11px", fontWeight: "bold"
    }
};

export default AdminDashboard;