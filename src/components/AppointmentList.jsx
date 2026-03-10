import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateStatus, deleteAppointment } from "../features/appointmentsSlice";
import { Select, Badge, Popconfirm, Tooltip, Pagination, message } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import {
  Section, SectionHeader, SectionTitle,
  TableWrapper, Table, THead, Th, Tr, Td,
  PatientName, DoctorName, StatusBadge,
  ActionRow, EmptyState,
} from "./AppointmentList.styles";

const { Option } = Select;

const PAGE_SIZE = 5;

const BADGE_STATUS = {
  Pending:   "warning",
  Confirmed: "success",
  Completed: "processing",
};

const AppointmentList = () => {
  const dispatch = useDispatch();
  const appointments = useSelector((s) => s.appointments.appointments);
  const [currentPage, setCurrentPage] = useState(1);

  const paginated = appointments.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  if (appointments.length === 0) {
    return (
      <Section>
        <EmptyState>
          <div>📭</div>
          No appointments yet. Schedule one using the form above!
        </EmptyState>
      </Section>
    );
  }

  return (
    <Section>
      <SectionHeader>
        <SectionTitle>📅 Appointments</SectionTitle>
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
              <Th>Patient</Th>
              <Th>Doctor</Th>
              <Th>Date</Th>
              <Th>Time</Th>
              <Th>Status</Th>
              <Th>Change Status</Th>
              <Th>Action</Th>
            </tr>
          </THead>
          <tbody>
            {paginated.map((appt, i) => (
              <Tr key={appt.id}>
                <Td>{(currentPage - 1) * PAGE_SIZE + i + 1}</Td>
                <Td><PatientName>{appt.patientName}</PatientName></Td>
                <Td><DoctorName>{appt.doctorName}</DoctorName></Td>
                <Td>{appt.date}</Td>
                <Td>{appt.time}</Td>
                <Td>
                  <StatusBadge $status={appt.status}>
                    {appt.status}
                  </StatusBadge>
                </Td>
                <Td>
                  <ActionRow>
                    <Select
                      value={appt.status}
                      onChange={(val) =>
                        dispatch(updateStatus({ id: appt.id, status: val }))
                      }
                      style={{ width: 130, borderRadius: 8 }}
                      size="small"
                    >
                      <Option value="Pending">🟡 Pending</Option>
                      <Option value="Confirmed">🟢 Confirmed</Option>
                      <Option value="Completed">🔵 Completed</Option>
                    </Select>
                  </ActionRow>
                </Td>
                <Td>
                  <Popconfirm
                    title="Delete Appointment"
                    description="Are you sure you want to remove this appointment?"
                    onConfirm={() => {
                      dispatch(deleteAppointment(appt.id));
                      message.success("Appointment removed.");
                      if (paginated.length === 1 && currentPage > 1)
                        setCurrentPage((p) => p - 1);
                    }}
                    okText="Yes, Delete"
                    cancelText="Cancel"
                    okButtonProps={{ danger: true }}
                  >
                    <Tooltip title="Delete appointment">
                      <button
                        style={{
                          background: "#fff0f0",
                          border: "1.5px solid #ffd6d6",
                          color: "#c0392b",
                          borderRadius: 8,
                          padding: "5px 10px",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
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
            showTotal={(total, range) =>
              `${range[0]}–${range[1]} of ${total} appointments`
            }
          />
        </div>
      )}
    </Section>
  );
};

export default AppointmentList;