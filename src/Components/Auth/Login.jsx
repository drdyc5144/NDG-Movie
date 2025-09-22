import React from "react";
import { SignUp_Container } from "./SignupStyle";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Flex } from "antd";
import { MdEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const nav = useNavigate();

  const onFinish = (values) => {
    console.log("Received values of form: ", values);
  };
  return (
    <SignUp_Container>
      <Form
        name="login"
        initialValues={{ remember: true }}
        style={{ maxWidth: 360 }}
        onFinish={onFinish}
        className="Form"
      >
        <h1>Welcome back!</h1>

        <Form.Item
          name="Username"
          rules={[{ required: true, message: "Please input your Username!" }]}
        >
          <Input prefix={<MdEmail />} placeholder="Username" />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[{ required: true, message: "Please input your Password!" }]}
        >
          <Input
            prefix={<LockOutlined />}
            type="password"
            placeholder="Password"
          />
        </Form.Item>
        <Form.Item>
          <Flex justify="space-between" align="center">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <a href="">Forgot password</a>
          </Flex>
        </Form.Item>

        <Form.Item>
          <Button
            onClick={() => nav("/Dashboard")}
            block
            type="primary"
            htmlType="submit"
          >
            Log in
          </Button>
          <Link to="/SignUp">
            or <span>Register now</span>
          </Link>
        </Form.Item>
      </Form>
    </SignUp_Container>
  );
};

export default Login;
