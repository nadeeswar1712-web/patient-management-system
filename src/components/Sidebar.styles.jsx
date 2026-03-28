import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const SidebarWrapper = styled.aside`
  width: 240px;
  min-height: calc(100vh - 68px);
  background: #ffffff;
  box-shadow: 2px 0 12px rgba(21, 101, 192, 0.08);
  display: flex;
  flex-direction: column;
  padding: 24px 0;
  position: sticky;
  top: 68px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 64px;
    padding: 16px 0;
  }
`;

export const SidebarSection = styled.div`
  margin-bottom: 8px;
`;

export const SidebarLabel = styled.span`
  font-size: 11px;
  font-weight: 700;
  color: #b0bec5;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 0 20px;
  display: block;
  margin-bottom: 6px;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: #546e7a;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  border-left: 3px solid transparent;
  position: relative;

  &:hover {
    background: #f0f7ff;
    color: #1565c0;
    border-left-color: #90caf9;
  }

  &.active {
    background: #e3f2fd;
    color: #1565c0;
    font-weight: 700;
    border-left-color: #1565c0;
  }

  @media (max-width: 768px) {
    padding: 12px;
    justify-content: center;
    gap: 0;
    border-left: none;
    border-radius: 10px;
    margin: 2px 8px;

    &.active {
      background: #e3f2fd;
      border-left: none;
    }
  }
`;

export const NavIcon = styled.span`
  font-size: 18px;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
`;

export const NavText = styled.span`
  @media (max-width: 768px) {
    display: none;
  }
`;

export const SidebarDivider = styled.hr`
  border: none;
  border-top: 1px solid #eef2f9;
  margin: 12px 16px;
`;

export const SidebarFooter = styled.div`
  margin-top: auto;
  padding: 16px 20px;
  font-size: 12px;
  color: #b0bec5;

  @media (max-width: 768px) {
    display: none;
  }
`;