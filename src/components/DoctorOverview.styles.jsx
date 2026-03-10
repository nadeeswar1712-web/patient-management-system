import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const ACCENTS = ["#1565c0", "#00796b", "#6a1b9a", "#c62828"];

export const Section = styled.section`
  padding: 28px 32px;
  animation: ${fadeIn} 0.5s ease;
`;

export const SectionTitle = styled.h2`
  font-family: Georgia, serif;
  font-size: 20px;
  color: #0a2e52;
  margin: 0 0 20px;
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

export const DoctorCard = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  background: #fff;
  border-radius: 14px;
  padding: 22px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
  border-left: 5px solid ${({ $index }) => ACCENTS[$index % ACCENTS.length]};
  transition: transform 0.2s, box-shadow 0.2s;
  height: 100%;
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 28px rgba(21, 101, 192, 0.14);
  }
`;

export const AvatarCircle = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: ${({ $index }) => ACCENTS[$index % ACCENTS.length]};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 800;
  font-family: Georgia, serif;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const DocName = styled.div`
  font-weight: 700;
  font-size: 16px;
  color: #0a2e52;
`;

export const Specialty = styled.div`
  font-size: 12px;
  color: #90a4ae;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const ApptCount = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #37474f;
  background: #f0f7ff;
  padding: 4px 10px;
  border-radius: 20px;
  strong { color: #1565c0; font-size: 15px; }
`;