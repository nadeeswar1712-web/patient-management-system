import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser, clearAuthError } from "../features/authSlice";
import {
  AuthContainer, AuthCard, Title, FormGroup, Input, InputWrapper,
  Button, ErrorText, LinkText
} from "./Login";
import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    password2: "",
    role: "patient" // default role
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    // If registered & logged in automatically, redirect
    if (token) navigate("/dashboard");
    dispatch(clearAuthError());
  }, [token, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.password2) {
      alert("Passwords do not match");
      return;
    }
    dispatch(registerUser(formData));
  };

  const getErrorText = () => {
    if (!error) return null;
    if (typeof error === "string") return error;
    // Format DRF multi-field errors
    const msgs = Object.values(error).flat();
    return msgs[0] || "Registration failed";
  };

  return (
    <AuthContainer>
      <AuthCard>
        <Title>Register Account</Title>
        <form onSubmit={handleSubmit}>
          {error && <ErrorText>{getErrorText()}</ErrorText>}
          
          <FormGroup>
            <InputWrapper>
              <UserOutlined className="icon" />
              <Input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </InputWrapper>
          </FormGroup>

          <FormGroup>
            <InputWrapper>
              <MailOutlined className="icon" />
              <Input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </InputWrapper>
          </FormGroup>

          <div style={{ display: 'flex', gap: '10px' }}>
            <FormGroup style={{ flex: 1 }}>
              <Input
                style={{ paddingLeft: '15px' }}
                type="text"
                name="first_name"
                placeholder="First Name"
                value={formData.first_name}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup style={{ flex: 1 }}>
              <Input
                style={{ paddingLeft: '15px' }}
                type="text"
                name="last_name"
                placeholder="Last Name"
                value={formData.last_name}
                onChange={handleChange}
              />
            </FormGroup>
          </div>

          <FormGroup>
            <InputWrapper>
              <LockOutlined className="icon" />
              <Input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </InputWrapper>
          </FormGroup>

          <FormGroup>
            <InputWrapper>
              <LockOutlined className="icon" />
              <Input
                type="password"
                name="password2"
                placeholder="Confirm Password"
                value={formData.password2}
                onChange={handleChange}
                required
              />
            </InputWrapper>
          </FormGroup>

          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Registering..." : "Register"}
          </Button>
        </form>

        <LinkText>
          Already have an account? <span onClick={() => navigate("/login")}>Login</span>
        </LinkText>
      </AuthCard>
    </AuthContainer>
  );
};

export default Register;
