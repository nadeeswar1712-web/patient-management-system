import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAppointment } from "../features/appointmentsSlice";
import { clearSelectedUser } from "../features/usersSlice";
import { Form, Input, Select, DatePicker, TimePicker, Alert, message } from "antd";
import {
  UserOutlined, MedicineBoxOutlined,
  CalendarOutlined, ClockCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { Card, CardTitle, PrefilledBanner, SubmitBtn } from "./AddAppointmentForm.styles";

const { Option } = Select;

const AddAppointmentForm = () => {
  const dispatch = useDispatch();
  const [form]   = Form.useForm();

  const doctors      = useSelector((s) => s.doctors.doctors);
  const selectedUser = useSelector((s) => s.users.selectedUser);

  // Pre-fill when user selected from directory
  useEffect(() => {
    if (selectedUser) {
      form.setFieldsValue({
        patientName: `${selectedUser.firstName} ${selectedUser.lastName}`,
      });
    }
  }, [selectedUser, form]);

  // ── Date/time validation helpers ──────────────────────────────────────────

  // Disable all calendar dates before today
  const disabledDate = (current) => {
    return current && current < dayjs().startOf("day");
  };

  // Disable past times when the selected date is TODAY
  const disabledTime = () => {
    const selectedDate = form.getFieldValue("date");
    const isToday =
      selectedDate && dayjs(selectedDate).isSame(dayjs(), "day");

    if (!isToday) return {};

    const now        = dayjs();
    const currentHour   = now.hour();
    const currentMinute = now.minute();

    return {
      disabledHours: () =>
        Array.from({ length: 24 }, (_, i) => i).filter((h) => h < currentHour),
      disabledMinutes: (selectedHour) => {
        if (selectedHour === currentHour) {
          return Array.from({ length: 60 }, (_, i) => i).filter(
            (m) => m <= currentMinute
          );
        }
        return [];
      },
    };
  };

  // When date changes, clear time if it's now invalid
  const handleDateChange = (date) => {
    const timeVal = form.getFieldValue("time");
    if (date && timeVal) {
      const isToday = dayjs(date).isSame(dayjs(), "day");
      if (isToday && dayjs(timeVal).isBefore(dayjs())) {
        form.setFieldsValue({ time: null });
        message.warning("Selected time was in the past and has been cleared.");
      }
    }
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleFinish = (values) => {
    const dateStr = dayjs(values.date).format("YYYY-MM-DD");
    const timeStr = dayjs(values.time).format("HH:mm");

    // Final safety check: combined datetime must be in future
    const combined = dayjs(`${dateStr} ${timeStr}`, "YYYY-MM-DD HH:mm");
    if (combined.isBefore(dayjs())) {
      message.error("❌ Cannot book an appointment in the past!");
      return;
    }

    dispatch(
      addAppointment({
        id:          Date.now(),  //doubt: is this a good way to generate unique ids for appointments ?
        patientName: values.patientName,
        doctorName:  values.doctorName,
        date:        dateStr,
        time:        timeStr,
        status:      values.status,
      })
    );

    form.resetFields();
    dispatch(clearSelectedUser());
    message.success("✅ Appointment scheduled successfully!");
  };

  const handleClearUser = () => {
    dispatch(clearSelectedUser());
    form.setFieldsValue({ patientName: "" });
  };

  return (
    <Card id="appointment-form">
      <CardTitle>➕ Schedule New Appointment</CardTitle>

      {selectedUser && (
        <PrefilledBanner>
          <span>
            ✅ Pre-filled from directory:{" "}
            <strong>
              {selectedUser.firstName} {selectedUser.lastName}
            </strong>
          </span>
          <button
            onClick={handleClearUser}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#c0392b",
              fontSize: 18,
              lineHeight: 1,
            }}
            title="Clear"
          >
            ✕
          </button>
        </PrefilledBanner>
      )}

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ status: "Pending" }}
      >
        <div className="row g-3">

          {/* Patient Name */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item
              label="Patient Name"
              name="patientName"
              rules={[{ required: true, message: "Patient name is required" }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="e.g. Jane Doe"
                readOnly={!!selectedUser}
                style={{
                  borderRadius: 10,
                  background: selectedUser ? "#f0f7ff" : undefined,
                }}
              />
            </Form.Item>
          </div>

          {/* Doctor */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item
              label="Doctor"
              name="doctorName"
              rules={[{ required: true, message: "Please select a doctor" }]}
            >
              <Select
                placeholder="— Select Doctor —"
                suffixIcon={<MedicineBoxOutlined />}
                style={{ borderRadius: 10 }}
              >
                {doctors.map((d) => (
                  <Option key={d.id} value={d.name}>
                    {d.name} · {d.specialty}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>

          {/* Date */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item
              label="Date"
              name="date"
              rules={[{ required: true, message: "Please pick a date" }]}
            >
              <DatePicker
                style={{ width: "100%", borderRadius: 10 }}
                disabledDate={disabledDate}
                onChange={handleDateChange}
                suffixIcon={<CalendarOutlined />}
                format="YYYY-MM-DD"
              />
            </Form.Item>
          </div>

          {/* Time */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item
              label="Time"
              name="time"
              rules={[{ required: true, message: "Please pick a time" }]}
            >
              <TimePicker
                style={{ width: "100%", borderRadius: 10 }}
                disabledTime={disabledTime}
                format="HH:mm"
                minuteStep={5}
                suffixIcon={<ClockCircleOutlined />}
                hideDisabledOptions
              />
            </Form.Item>
          </div>

          {/* Status */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item label="Status" name="status">
              <Select style={{ borderRadius: 10 }}>
                <Option value="Pending">🟡 Pending</Option>
                <Option value="Confirmed">🟢 Confirmed</Option>
                <Option value="Completed">🔵 Completed</Option>
              </Select>
            </Form.Item>
          </div>

          {/* Submit */}
          <div className="col-12 col-md-6 col-lg-4 d-flex align-items-end">
            <Form.Item style={{ marginBottom: 0, width: "100%" }}>
              <SubmitBtn type="submit" style={{ width: "100%" }}>
                <CheckCircleOutlined /> &nbsp;Add Appointment
              </SubmitBtn>
            </Form.Item>
          </div>

        </div>
      </Form>
    </Card>
  );
};

export default AddAppointmentForm;