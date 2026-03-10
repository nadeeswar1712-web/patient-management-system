import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Segoe UI', 'Helvetica Neue', sans-serif;
    background: #eef4fc;
    color: #2c3e50;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  /* Ant Design overrides */
  .ant-pagination {
    display: flex;
    justify-content: center;
    margin-top: 24px !important;
  }

  .ant-pagination-item-active {
    border-color: #1565c0 !important;
  }

  .ant-pagination-item-active a {
    color: #1565c0 !important;
  }

  .ant-select-selector {
    border-radius: 8px !important;
  }

  .ant-tag {
    border-radius: 20px !important;
    font-weight: 600 !important;
    font-size: 11px !important;
  }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #f1f5fb; }
  ::-webkit-scrollbar-thumb { background: #90b4e6; border-radius: 10px; }
`;

export const AppWrapper = styled.div`
  min-height: 100vh;
  background: #eef4fc;
`;

export const Main = styled.main`
  max-width: 1300px;
  margin: 0 auto;
  padding-bottom: 60px;
`;

export const HRule = styled.hr`
  border: none;
  border-top: 1px solid #dce8f5;
  margin: 0 32px;
`;