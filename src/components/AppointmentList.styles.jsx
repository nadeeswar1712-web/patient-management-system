import styled, { keyframes, css } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Section = styled.section`
  padding: 28px 32px;
  animation: ${fadeIn} 0.4s ease;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  flex-wrap: wrap;
  gap: 12px;
`;

export const SectionTitle = styled.h2`
  font-family: Georgia, serif;
  font-size: 20px;
  color: #0a2e52;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  &::after {
    content: "";
    display: block;
    width: 32px;
    height: 3px;
    background: #1565c0;
    border-radius: 2px;
    margin-left: 8px;
  }
`;

export const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 14px;
  box-shadow: 0 4px 24px rgba(21, 101, 192, 0.1);
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  min-width: 700px;
`;

export const THead = styled.thead`
  background: linear-gradient(135deg, #0a2e52, #1565c0);
`;

export const Th = styled.th`
  padding: 14px 18px;
  text-align: left;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  white-space: nowrap;
`;

export const Tr = styled.tr`
  border-bottom: 1px solid #eef2f9;
  transition: background 0.15s;
  &:hover { background: #f0f7ff; }
  &:last-child { border-bottom: none; }
`;

export const Td = styled.td`
  padding: 13px 18px;
  color: #2c3e50;
  vertical-align: middle;
  white-space: nowrap;
`;

export const PatientName = styled.span`
  font-weight: 700;
  color: #0a2e52;
`;

export const DoctorName = styled.span`
  color: #1565c0;
  font-weight: 500;
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  ${({ $status }) => {
    const map = {
      Pending:   { bg: "#fff8e1", color: "#e65100", dot: "#ffb300" },
      Confirmed: { bg: "#e8f5e9", color: "#1b5e20", dot: "#43a047" },
      Completed: { bg: "#e3f2fd", color: "#0d47a1", dot: "#1976d2" },
    };
    const c = map[$status] || map.Pending;
    return css`
      background: ${c.bg};
      color: ${c.color};
      &::before {
        content: "";
        width: 7px; height: 7px;
        border-radius: 50%;
        background: ${c.dot};
        display: inline-block;
      }
    `;
  }}
`;

export const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #90a4ae;
  font-size: 15px;
  div { font-size: 40px; margin-bottom: 12px; }
`;