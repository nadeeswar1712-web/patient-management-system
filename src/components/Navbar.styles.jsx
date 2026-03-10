import styled, { keyframes } from "styled-components";

const slideDown = keyframes`
  from { transform: translateY(-100%); opacity: 0; }
  to   { transform: translateY(0);     opacity: 1; }
`;

export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #0a2e52 0%, #1565c0 100%);
  padding: 0 40px;
  height: 68px;
  box-shadow: 0 4px 20px rgba(21, 101, 192, 0.35);
  position: sticky;
  top: 0;
  z-index: 100;
  animation: ${slideDown} 0.5s ease;
`;

export const LogoGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const LogoIcon = styled.div`
  width: 38px;
  height: 38px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

export const LogoText = styled.span`
  font-family: Georgia, serif;
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  span { color: #90caf9; }
`;

export const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const NavTag = styled.span`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.65);
  font-style: italic;
  @media (max-width: 600px) { display: none; }
`;

export const NavBadge = styled.div`
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 4px 14px;
  font-size: 12px;
  color: #90caf9;
  font-weight: 600;
`;