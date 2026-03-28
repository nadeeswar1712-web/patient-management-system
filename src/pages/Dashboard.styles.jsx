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

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
`;

export const StatCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(21, 101, 192, 0.09);
  border-top: 4px solid ${({ $color }) => $color || "#1565c0"};
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 28px rgba(21, 101, 192, 0.15);
  }
`;

export const StatIcon = styled.div`
  font-size: 32px;
  margin-bottom: 12px;
`;

export const StatValue = styled.div`
  font-size: 32px;
  font-weight: 800;
  color: ${({ $color }) => $color || "#1565c0"};
  font-family: Georgia, serif;
`;

export const StatLabel = styled.div`
  font-size: 13px;
  color: #90a4ae;
  font-weight: 500;
  margin-top: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const SectionTitle = styled.h2`
  font-family: Georgia, serif;
  font-size: 18px;
  color: #0a2e52;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const RecentCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(21, 101, 192, 0.09);
`;

export const EncryptBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #e8f5e9;
  color: #2e7d32;
  border: 1px solid #c8e6c9;
  border-radius: 20px;
  padding: 4px 14px;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 20px;
`;