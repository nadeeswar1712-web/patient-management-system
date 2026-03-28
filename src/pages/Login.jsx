import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, clearAuthError } from "../features/authSlice";
import styled from "styled-components";
import { LockOutlined, UserOutlined } from "@ant-design/icons";

export const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f0f2f5;
`;

export const AuthCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
`;

export const Title = styled.h2`
  text-align: center;
  color: #1890ff;
  margin-bottom: 30px;
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px 15px 10px 40px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 16px;
  &:focus {
    outline: none;
    border-color: #40a9ff;
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }
`;

export const InputWrapper = styled.div`
  position: relative;
  .icon {
    position: absolute;
    top: 50%;
    left: 15px;
    transform: translateY(-50%);
    color: #bfbfbf;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #1890ff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
  &:hover {
    background-color: #40a9ff;
  }
  &:disabled {
    background-color: #d9d9d9;
    cursor: not-allowed;
  }
`;

export const ErrorText = styled.div`
  color: #ff4d4f;
  margin-bottom: 15px;
  text-align: center;
`;

export const LinkText = styled.div`
  text-align: center;
  margin-top: 20px;
  color: #595959;
  span {
    color: #1890ff;
    cursor: pointer;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    // If already logged in, redirect to dashboard
    if (token) navigate("/dashboard");
    dispatch(clearAuthError());
  }, [token, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      dispatch(loginUser({ username, password }));
    }
  };

  return (
    <AuthContainer>
      <AuthCard>
        <Title>Medicare System</Title>
        <form onSubmit={handleSubmit}>
          {error && <ErrorText>{error}</ErrorText>}
          
          <FormGroup>
            <InputWrapper>
              <UserOutlined className="icon" />
              <Input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </InputWrapper>
          </FormGroup>

          <FormGroup>
            <InputWrapper>
              <LockOutlined className="icon" />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </InputWrapper>
          </FormGroup>

          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Logging in..." : "Login"}
          </Button>
        </form>

        <LinkText>
          Don't have an account? <span onClick={() => navigate("/register")}>Register</span>
        </LinkText>
      </AuthCard>
    </AuthContainer>
  );
};

export default Login;
