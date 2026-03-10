import React from "react";
import { useSelector } from "react-redux";
import { Statistic, Card as AntCard } from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import {
  Section, SectionTitle,
  DoctorCard, AvatarCircle, Info, DocName, Specialty, ApptCount,
} from "./DoctorOverview.styles";

const DoctorOverview = () => {
  const doctors      = useSelector((s) => s.doctors.doctors);
  const appointments = useSelector((s) => s.appointments.appointments);

  const countByStatus = (name, status) =>
    appointments.filter(
      (a) => a.doctorName === name && a.status === status
    ).length;

  const upcomingCount = (name) =>
    appointments.filter(
      (a) =>
        a.doctorName === name &&
        (a.status === "Pending" || a.status === "Confirmed")
    ).length;

  return (
    <Section>
      <SectionTitle>👨‍⚕️ Doctor Overview</SectionTitle>

      <div className="row g-3">
        {doctors.map((doc, i) => (
          <div className="col-12 col-sm-6 col-xl-3" key={doc.id}>
            <DoctorCard $index={i}>
              <AvatarCircle $index={i}>
                {doc.name.split(" ").pop()[0]}
              </AvatarCircle>
              <Info>
                <DocName>{doc.name}</DocName>
                <Specialty>{doc.specialty}</Specialty>
                <ApptCount>
                  <CalendarOutlined />
                  <strong>{upcomingCount(doc.name)}</strong>
                  &nbsp;upcoming
                </ApptCount>

                {/* Mini stats using Ant Design Statistic */}
                <div className="d-flex gap-3 mt-2">
                  <Statistic
                    title="Pending"
                    value={countByStatus(doc.name, "Pending")}
                    valueStyle={{ color: "#e65100", fontSize: 16 }}
                  />
                  <Statistic
                    title="Done"
                    value={countByStatus(doc.name, "Completed")}
                    valueStyle={{ color: "#1565c0", fontSize: 16 }}
                  />
                </div>
              </Info>
            </DoctorCard>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default DoctorOverview;