import React, { useMemo } from "react";
import { useSelector }     from "react-redux";
import { Statistic }       from "antd";
import {
  MedicineBoxOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  HeartOutlined,
} from "@ant-design/icons";
import { decryptAppointment } from "../utils/encryption";
import {
  Section, SectionTitle,
  DoctorCard, AvatarCircle, Info, DocName, Specialty, ApptCount,
} from "./DoctorOverview.styles";

const DoctorOverview = () => {
  const doctors      = useSelector((s) => s.doctors.doctors || []);
  const appointments = useSelector((s) => s.appointments.appointments || []);

  const countByStatus = (docId, status) =>
    (appointments || []).filter(
      (a) => a.doctor?.id === docId && a.status === status
    ).length;

  const upcomingCount = (docId) =>
    (appointments || []).filter(
      (a) =>
        a.doctor?.id === docId &&
        (a.status === "pending" || a.status === "confirmed")
    ).length;

  return (
    <Section>
      <SectionTitle>
        <MedicineBoxOutlined style={{ color: "#1565c0", marginRight: 8 }} />
        Doctor Overview
      </SectionTitle>

      <div className="row g-3">
        {doctors.map((doc, i) => (
          <div className="col-12 col-sm-6 col-xl-3" key={doc.id}>
            <DoctorCard $index={i}>
              <AvatarCircle $index={i}>
                {(doc.user?.last_name || "D")[0]}
              </AvatarCircle>
              <Info>
                <DocName>
                  <MedicineBoxOutlined style={{ marginRight: 6 }} />
                  Dr. {doc.user?.first_name} {doc.user?.last_name}
                </DocName>
                <Specialty>
                  <HeartOutlined style={{ marginRight: 4 }} />
                  {doc.specialty}
                </Specialty>
                <ApptCount>
                  <CalendarOutlined style={{ marginRight: 4 }} />
                  <strong>{upcomingCount(doc.id)}</strong>&nbsp;upcoming
                </ApptCount>

                <div className="d-flex gap-3 mt-2">
                  {/* ── Fix: styles.content instead of valueStyle ── */}
                  <Statistic
                    title={
                      <span style={{ fontSize: 11 }}>
                        <ClockCircleOutlined
                          style={{ color: "#e65100", marginRight: 4 }}
                        />
                        Pending
                      </span>
                    }
                    value={countByStatus(doc.id, "pending")}
                    styles={{
                      content: { color: "#e65100", fontSize: 16 },
                    }}
                  />
                  <Statistic
                    title={
                      <span style={{ fontSize: 11 }}>
                        <CheckCircleOutlined
                          style={{ color: "#1565c0", marginRight: 4 }}
                        />
                        Done
                      </span>
                    }
                    value={countByStatus(doc.id, "completed")}
                    styles={{
                      content: { color: "#1565c0", fontSize: 16 },
                    }}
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