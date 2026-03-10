import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -600px 0; }
  100% { background-position:  600px 0; }
`;

export const Section = styled.section`
  padding: 28px 32px;
  animation: ${fadeIn} 0.4s ease;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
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
    margin-left: 6px;
  }
`;

export const UserCard = styled.div`
  background: #ffffff;
  border-radius: 14px;
  padding: 18px;
  box-shadow: 0 3px 16px rgba(21, 101, 192, 0.09);
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  transition: transform 0.2s, box-shadow 0.2s;
  border-top: 3px solid ${({ $gender }) =>
    $gender === "male" ? "#1565c0" : "#c2185b"};

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 28px rgba(21, 101, 192, 0.16);
  }
`;

export const UserTop = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const Avatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  object-fit: cover;
  border: 2px solid ${({ $gender }) =>
    $gender === "male" ? "#bbdefb" : "#f8bbd0"};
  flex-shrink: 0;
`;

export const UserMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const UserName = styled.div`
  font-weight: 700;
  font-size: 14px;
  color: #0a2e52;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid #f0f4fb;
  margin: 2px 0;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 12px;
  color: #546e7a;
  span {
    color: #0a2e52;
    font-weight: 500;
    word-break: break-word;
  }
`;

export const UseAsPatientBtn = styled.button`
  margin-top: auto;
  padding: 8px 0;
  width: 100%;
  background: linear-gradient(135deg, #0a2e52, #1565c0);
  color: #fff;
  border: none;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.4px;
  transition: opacity 0.2s, transform 0.2s;
  &:hover {
    opacity: 0.88;
    transform: scale(1.02);
  }
`;

export const SkeletonCard = styled.div`
  background: linear-gradient(90deg, #e9f0fb 25%, #f5f8ff 50%, #e9f0fb 75%);
  background-size: 600px 100%;
  animation: ${shimmer} 1.4s infinite linear;
  border-radius: 14px;
  height: 220px;
`;

export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 28px;
`;