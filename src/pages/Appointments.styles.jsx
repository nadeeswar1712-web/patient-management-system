import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const PageWrapper = styled.div`
  animation: ${fadeUp} 0.4s ease;
`;

export const PageTitle = styled.h1`
  font-family: Georgia, serif;
  font-size: 24px;
  color: #0a2e52;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const AddButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  background: linear-gradient(135deg, #0a2e52, #1565c0);
  color: #fff;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  margin-bottom: 20px;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(21, 101, 192, 0.3);

  &:hover {
    color: #fff;
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(21, 101, 192, 0.4);
  }
`;