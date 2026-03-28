import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Segoe UI', 'Helvetica Neue', sans-serif;
    background: #eef4fc;
    color: #2c3e50;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  .ant-pagination { display: flex; justify-content: center; margin-top: 24px !important; }
  .ant-pagination-item-active { border-color: #1565c0 !important; }
  .ant-pagination-item-active a { color: #1565c0 !important; }
  .ant-tag { border-radius: 20px !important; font-weight: 600 !important; font-size: 11px !important; }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #f1f5fb; }
  ::-webkit-scrollbar-thumb { background: #90b4e6; border-radius: 10px; }
`;

export const AppWrapper = styled.div`
  min-height: 100vh;
  background: #eef4fc;
  display: flex;
  flex-direction: column;
`;

export const LayoutWrapper = styled.div`
  display: flex;
  flex: 1;
  overflow: hidden;
`;

export const MainContent = styled.main`
  flex: 1;
  overflow-y: auto;
  padding: 28px 32px;
  min-height: calc(100vh - 68px);

  @media (max-width: 768px) {
    padding: 16px;
  }
`;