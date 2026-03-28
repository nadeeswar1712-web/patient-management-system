import React, { useState, useMemo, useCallback } from "react";
import { useSelector, useDispatch }               from "react-redux";
import { updateStatus, deleteAppointment, fetchAppointments } from "../features/appointmentsSlice";
import { Select, Badge, Popconfirm, Tooltip, Pagination, message } from "antd";
import {
  DeleteOutlined, LockOutlined, CalendarOutlined,
  UserOutlined, MedicineBoxOutlined, ClockCircleOutlined,
  CheckCircleOutlined, CloseCircleOutlined, SyncOutlined,
} from "@ant-design/icons";
import {
  Section, SectionHeader, SectionTitle,
  TableWrapper, Table, THead, Th, Tr, Td,
  PatientName, DoctorName, StatusBadge,
  ActionRow, EmptyState,
} from "./AppointmentList.styles";

const { Option } = Select;
const PAGE_SIZE  = 5;

const AppointmentList = () => {
  const dispatch   = useDispatch();
  const appointments = useSelector((s) => s.appointments.appointments);
  const status       = useSelector((s) => s.appointments.status);
  const [currentPage, setCurrentPage] = useState(1);
  
  React.useEffect(() => {
    if (status === "idle") {
      dispatch(fetchAppointments());
    }
  }, [status, dispatch]);
  
  const paginated = useMemo(
    () => appointments.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [appointments, currentPage]
  );

  const handleStatusChange = useCallback(
    (id, val) => dispatch(updateStatus({ id, status: val })),
    [dispatch]
  );

  const handleDelete = useCallback(
    (id) => {
      dispatch(deleteAppointment(id));
      message.success("Appointment removed.");
      if (paginated.length === 1 && currentPage > 1)
        setCurrentPage((p) => p - 1);
    },
    [dispatch, paginated.length, currentPage]
  );

  if (appointments.length === 0) {
    return (
      <Section>
        <EmptyState>
          <CalendarOutlined style={{ fontSize: 48, color: "#b0bec5" }} />
          <p style={{ marginTop: 12 }}>No appointments yet. Schedule one!</p>
        </EmptyState>
      </Section>
    );
  }

  return (
    <Section>
      <SectionHeader>
        <SectionTitle>
          <CalendarOutlined style={{ color: "#1565c0", marginRight: 8 }} />
          Appointments
        </SectionTitle>
        <Badge
          count={appointments.length}
          style={{ backgroundColor: "#1565c0" }}
          overflowCount={999}
        />
      </SectionHeader>

      <TableWrapper>
        <Table>
          <THead>
            <tr>
              <Th>#</Th>
              <Th><UserOutlined style={{ marginRight: 6 }} />Patient</Th>
              <Th><MedicineBoxOutlined style={{ marginRight: 6 }} />Doctor</Th>
              <Th><CalendarOutlined style={{ marginRight: 6 }} />Date</Th>
              <Th><ClockCircleOutlined style={{ marginRight: 6 }} />Time</Th>
              <Th><CheckCircleOutlined style={{ marginRight: 6 }} />Status</Th>
              <Th><SyncOutlined style={{ marginRight: 6 }} />Change Status</Th>
              <Th><DeleteOutlined style={{ marginRight: 6 }} />Action</Th>
            </tr>
          </THead>
          <tbody>
            {paginated.map((appt, i) => (
              <Tr key={appt.id}>
                <Td>{(currentPage - 1) * PAGE_SIZE + i + 1}</Td>
                <Td><PatientName>{appt.patient?.user?.first_name} {appt.patient?.user?.last_name}</PatientName></Td>
                <Td><DoctorName>{appt.doctor?.user?.first_name} {appt.doctor?.user?.last_name}</DoctorName></Td>
                <Td>{appt.date}</Td>
                <Td>{appt.time}</Td>
                <Td>
                  <StatusBadge $status={appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}>
                    {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                  </StatusBadge>
                </Td>
                <Td>
                  <ActionRow>
                    <Select
                      value={appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                      onChange={(val) => handleStatusChange(appt.id, val)}
                      style={{ width: 140 }}
                      size="small"
                    >
                      <Option value="Pending">
                        <ClockCircleOutlined style={{ color: "#e65100", marginRight: 6 }} />
                        Pending
                      </Option>
                      <Option value="Confirmed">
                        <CheckCircleOutlined style={{ color: "#2e7d32", marginRight: 6 }} />
                        Confirmed
                      </Option>
                      <Option value="Completed">
                        <CheckCircleOutlined style={{ color: "#0d47a1", marginRight: 6 }} />
                        Completed
                      </Option>
                    </Select>
                  </ActionRow>
                </Td>
                <Td>
                  <Popconfirm
                    title="Delete Appointment"
                    description="Are you sure you want to remove this?"
                    icon={<CloseCircleOutlined style={{ color: "#c0392b" }} />}
                    onConfirm={() => handleDelete(appt.id)}
                    okText="Yes, Delete"
                    cancelText="Cancel"
                    okButtonProps={{ danger: true }}
                  >
                    <Tooltip title="Delete appointment">
                      <button style={{
                        background: "#fff0f0",
                        border: "1.5px solid #ffd6d6",
                        color: "#c0392b",
                        borderRadius: 8,
                        padding: "5px 10px",
                        cursor: "pointer",
                      }}>
                        <DeleteOutlined />
                      </button>
                    </Tooltip>
                  </Popconfirm>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </TableWrapper>

      {appointments.length > PAGE_SIZE && (
        <div className="d-flex justify-content-center mt-4">
          <Pagination
            current={currentPage}
            pageSize={PAGE_SIZE}
            total={appointments.length}
            onChange={(page) => setCurrentPage(page)}
            showSizeChanger={false}
            showTotal={(total, range) => `${range[0]}–${range[1]} of ${total}`}
          />
        </div>
      )}
    </Section>
  );
};

export default AppointmentList;