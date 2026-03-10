import styled, { keyframes } from "styled-components";

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Card = styled.div`
  background: #ffffff;
  margin: 28px 32px 0;
  border-radius: 16px;
  padding: 28px 32px;
  box-shadow: 0 4px 24px rgba(21, 101, 192, 0.1);
  border-top: 4px solid #1565c0;
  animation: ${slideUp} 0.4s ease;
`;

export const CardTitle = styled.h2`
  font-family: Georgia, serif;
  font-size: 20px;
  color: #0a2e52;
  margin: 0 0 16px;
`;

export const PrefilledBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #e8f5e9;
  border: 1px solid #c8e6c9;
  border-radius: 10px;
  padding: 10px 16px;
  margin-bottom: 20px;
  font-size: 13px;
  color: #2e7d32;
  font-weight: 600;
  flex-wrap: wrap;
  gap: 8px;
`;

export const SubmitBtn = styled.button`
  padding: 10px 32px;
  background: linear-gradient(135deg, #0a2e52, #1565c0);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.4px;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(21, 101, 192, 0.3);
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(21, 101, 192, 0.4);
  }
  &:active { transform: translateY(0); }
`;