import React from "react";
// import BG from "../../assets/BG.jpg";
import { SignUp_Container } from "./SignupStyle";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Flex } from "antd";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

const SignUp = () => {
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
        <h1>Create Account</h1>

        <Form.Item
          name="Name"
          rules={[{ required: true, message: "Please input your name!" }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Name" />
        </Form.Item>

        <Form.Item
          name="Email"
          rules={[{ required: true, message: "Please input your email!" }]}
        >
          <Input prefix={<MdEmail />} placeholder="email" />
        </Form.Item>

        <Form.Item
          name="Username"
          rules={[{ required: true, message: "Please input your Username!" }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Username" />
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
          <Button block type="primary" htmlType="submit">
            Sign up
          </Button>{" "}
          <Link to="/Login">
            <span>or Sign in</span>
          </Link>
        </Form.Item>
      </Form>
    </SignUp_Container>
  );
};

export default SignUp;
