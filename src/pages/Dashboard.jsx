import React, { useMemo, useEffect } from "react";
import { useSelector, useDispatch }     from "react-redux";
import { Tag }             from "antd";
import {
  CalendarOutlined, ClockCircleOutlined, CheckCircleOutlined,
  TeamOutlined, MedicineBoxOutlined, LockOutlined,
  FileTextOutlined, UserOutlined,
} from "@ant-design/icons";
import {
  PageWrapper, PageTitle, StatsGrid, StatCard, StatIcon,
  StatValue, StatLabel, SectionTitle, RecentCard,
} from "./Dashboard.styles";
import axiosInstance from "../api/axiosInstance";
import { fetchAppointments } from "../features/appointmentsSlice";

const STATUS_COLOR = {
  Pending:   "orange",
  Confirmed: "green",
  Completed: "blue",
};

const Dashboard = () => {
  const dispatch = useDispatch();
  const rawAppointments = useSelector((s) => s.appointments.appointments || []);
  const apptStatus      = useSelector((s) => s.appointments.status);
  const [statsData, setStatsData] = React.useState(null);

  useEffect(() => {
    if (apptStatus === "idle") dispatch(fetchAppointments());
  }, [dispatch, apptStatus]);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get("/dashboard/");
        setStatsData(res.data);
      } catch (e) {
        console.error("Failed to load dashboard stats", e);
      }
    };
    fetchStats();
  }, []);

  const stats = useMemo(() => {
    if (!statsData) return [];
    return [
      { icon: <CalendarOutlined  />, label: "Total Appointments", value: statsData.total_appointments, color: "#1565c0" },
      { icon: <ClockCircleOutlined />, label: "Pending",          value: statsData.appointments_by_status?.pending || 0, color: "#e65100" },
      { icon: <CheckCircleOutlined />, label: "Confirmed",        value: statsData.appointments_by_status?.confirmed || 0, color: "#2e7d32" },
      { icon: <CheckCircleOutlined />, label: "Completed",        value: statsData.appointments_by_status?.completed || 0, color: "#0d47a1" },
      { icon: <TeamOutlined />,        label: "Total Patients",   value: statsData.total_patients, color: "#6a1b9a" },
      { icon: <MedicineBoxOutlined />, label: "Total Doctors",    value: statsData.total_doctors, color: "#00796b" },
    ];
  }, [statsData]);

  const recentAppointments = useMemo(
    () => [...rawAppointments].slice().reverse().slice(0, 5),
    [rawAppointments]
  );


  return (
    <PageWrapper>
      <PageTitle>
        <FileTextOutlined style={{ color: "#1565c0", marginRight: 10 }} />
        Dashboard
      </PageTitle>

      {/* Stats */}
      <StatsGrid>
        {stats.map((s, i) => (
          <StatCard key={i} $color={s.color}>
            <StatIcon style={{ color: s.color, fontSize: 28 }}>{s.icon}</StatIcon>
            <StatValue $color={s.color}>{s.value}</StatValue>
            <StatLabel>{s.label}</StatLabel>
          </StatCard>
        ))}
      </StatsGrid>

      {/* Recent */}
      <SectionTitle>
        <CalendarOutlined style={{ color: "#1565c0", marginRight: 8 }} />
        Recent Appointments
      </SectionTitle>
      <RecentCard>
        {recentAppointments.length === 0 ? (
          <div className="text-center text-muted py-4">
            <CalendarOutlined style={{ fontSize: 36, color: "#b0bec5" }} />
            <p className="mt-2">No appointments yet.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead style={{ background: "#f0f7ff" }}>
                <tr>
                  <th>#</th>
                  <th><UserOutlined style={{ marginRight: 4 }} />Patient</th>
                  <th><MedicineBoxOutlined style={{ marginRight: 4 }} />Doctor</th>
                  <th><CalendarOutlined style={{ marginRight: 4 }} />Date</th>
                  <th><ClockCircleOutlined style={{ marginRight: 4 }} />Time</th>
                  <th><CheckCircleOutlined style={{ marginRight: 4 }} />Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map((appt, i) => (
                  <tr key={appt.id}>
                    <td>{i + 1}</td>
                    <td><strong>{appt.patient?.user?.first_name} {appt.patient?.user?.last_name}</strong></td>
                    <td>{appt.doctor?.user?.first_name} {appt.doctor?.user?.last_name}</td>
                    <td>{appt.date}</td>
                    <td>{appt.time}</td>
                    <td>
                      <Tag color={STATUS_COLOR[appt.status.charAt(0).toUpperCase() + appt.status.slice(1)] || "orange"}>
                        {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                      </Tag>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </RecentCard>
    </PageWrapper>
  );
};

export default Dashboard;