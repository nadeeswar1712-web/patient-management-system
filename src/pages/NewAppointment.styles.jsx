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

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #1565c0;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  margin-bottom: 16px;

  &:hover {
    color: #0a2e52;
    text-decoration: underline;
  }
`;