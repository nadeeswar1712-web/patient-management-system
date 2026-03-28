import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAppointment } from "../features/appointmentsSlice";
import { clearSelectedUser } from "../features/usersSlice";
import { fetchDoctors } from "../features/doctorSlice";
import { Form, Input, Select, DatePicker, TimePicker, message } from "antd";
import {
  UserOutlined,
  MedicineBoxOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseOutlined,
  PlusOutlined,
  SafetyOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import {
  Card, CardTitle, PrefilledBanner, SubmitBtn,
} from "./AddAppointmentForm.styles";

const { Option } = Select;

const AddAppointmentForm = () => {
  const dispatch     = useDispatch();
  const [form]       = Form.useForm();
  const doctors      = useSelector((s) => s.doctors.doctors);
  const status       = useSelector((s) => s.doctors.status);
  const selectedUser = useSelector((s) => s.users.selectedUser);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDoctors());
    }
  }, [dispatch, status]);

  useEffect(() => {
    if (selectedUser) {
      form.setFieldsValue({
        patientName: `${selectedUser.firstName} ${selectedUser.lastName}`,
      });
    }
  }, [selectedUser, form]);

  const disabledDate = (current) =>
    current && current < dayjs().startOf("day");

  const disabledTime = () => {
    const selectedDate = form.getFieldValue("date");
    const isToday = selectedDate && dayjs(selectedDate).isSame(dayjs(), "day");
    if (!isToday) return {};
    const now = dayjs();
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

  const handleFinish = (values) => {
    const dateStr = dayjs(values.date).format("YYYY-MM-DD");
    const timeStr = dayjs(values.time).format("HH:mm");
    const combined = dayjs(`${dateStr} ${timeStr}`, "YYYY-MM-DD HH:mm");

    if (combined.isBefore(dayjs())) {
      message.error("Cannot book an appointment in the past!");
      return;
    }

    dispatch(addAppointment({
      patient_id:  values.patientId,
      doctor_id:   values.doctorId,
      date:        dateStr,
      time:        timeStr,
      status:      values.status.toLowerCase(),
    }));

    form.resetFields();
    dispatch(clearSelectedUser());
    message.success("Appointment scheduled successfully!");
  };

  const handleClearUser = () => {
    dispatch(clearSelectedUser());
    form.setFieldsValue({ patientName: "" });
  };

  return (
    <Card id="appointment-form">
      <CardTitle>
        <PlusOutlined style={{ color: "#1565c0", marginRight: 10 }} />
        Schedule New Appointment
      </CardTitle>

      {selectedUser && (
        <PrefilledBanner>
          <span>
            <SafetyOutlined style={{ marginRight: 6, color: "#2e7d32" }} />
            Pre-filled from directory:{" "}
            <strong>{selectedUser.firstName} {selectedUser.lastName}</strong>
          </span>
          <button onClick={handleClearUser} style={{
            background: "none", border: "none",
            cursor: "pointer", color: "#c0392b", fontSize: 16,
          }}>
            <CloseOutlined />
          </button>
        </PrefilledBanner>
      )}

      <Form form={form} layout="vertical" onFinish={handleFinish} initialValues={{ status: "Pending" }}>
        <div className="row g-3">

          {/* Patient ID */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item
              label="Patient ID"
              name="patientId"
              rules={[{ required: true, message: "Patient ID is required" }]}
            >
              <Input
                type="number"
                prefix={<UserOutlined style={{ color: "#1565c0" }} />}
                placeholder="e.g. 1"
              />
            </Form.Item>
          </div>

          {/* Doctor */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item
              label="Doctor"
              name="doctorId"
              rules={[{ required: true, message: "Please select a doctor" }]}
            >
              <Select
                placeholder="— Select Doctor —"
                suffixIcon={<MedicineBoxOutlined style={{ color: "#1565c0" }} />}
                style={{ borderRadius: 10 }}
              >
                {doctors.map((d) => (
                  <Option key={d.id} value={d.id}>
                    <MedicineBoxOutlined style={{ color: "#1565c0", marginRight: 6 }} />
                    {d.user?.first_name} {d.user?.last_name} · {d.specialty}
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
                suffixIcon={<CalendarOutlined style={{ color: "#1565c0" }} />}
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
                suffixIcon={<ClockCircleOutlined style={{ color: "#1565c0" }} />}
                hideDisabledOptions
              />
            </Form.Item>
          </div>

          {/* Status */}
          <div className="col-12 col-md-6 col-lg-4">
            <Form.Item label="Status" name="status">
              <Select style={{ borderRadius: 10 }}>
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
            </Form.Item>
          </div>

          {/* Submit */}
          <div className="col-12 col-md-6 col-lg-4 d-flex align-items-end">
            <Form.Item style={{ marginBottom: 0, width: "100%" }}>
              <SubmitBtn type="submit" style={{ width: "100%" }}>
                <CheckCircleOutlined style={{ marginRight: 8 }} />
                Add Appointment
              </SubmitBtn>
            </Form.Item>
          </div>

        </div>
      </Form>
    </Card>
  );
};

export default AddAppointmentForm;