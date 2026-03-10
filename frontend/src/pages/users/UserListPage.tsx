import { useState } from "react";
import {
  Table,
  Button,
  Tag,
  Space,
  Popconfirm,
  message,
  Modal,
  Form,
  Input,
  Select,
  Typography,
} from "antd";
import { PlusOutlined, LockOutlined, UnlockOutlined } from "@ant-design/icons";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUsers,
  createUser,
  toggleActiveUser,
} from "../../services/user.service";
import type { User } from "../../types/user.type";
import dayjs from "dayjs";

const { Title } = Typography;

const roleColors: Record<string, string> = {
  admin: "red",
  technician: "blue",
  customer: "green",
};

const roleLabels: Record<string, string> = {
  admin: "Admin",
  technician: "Kỹ thuật viên",
  customer: "Khách hàng",
};

const UserListPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // Fetch danh sách users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  // Mutation tạo user
  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      message.success("Tạo tài khoản thành công!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setIsModalOpen(false);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Có lỗi xảy ra!");
    },
  });

  // Mutation khoá/mở tài khoản
  const toggleMutation = useMutation({
    mutationFn: toggleActiveUser,
    onSuccess: (data) => {
      message.success(
        data.isActive ? "Đã mở tài khoản!" : "Đã khoá tài khoản!",
      );
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: () => message.error("Có lỗi xảy ra!"),
  });

  const columns = [
    {
      title: "Username",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Họ tên",
      key: "fullName",
      render: (_: any, record: User) =>
        record.customer?.fullName || record.technician?.fullName || "—",
    },
    {
      title: "SĐT",
      key: "phone",
      render: (_: any, record: User) =>
        record.customer?.phone || record.technician?.phone || "—",
    },
    {
      title: "Vai trò",
      dataIndex: "role",
      key: "role",
      render: (role: string) => (
        <Tag color={roleColors[role]}>{roleLabels[role]}</Tag>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) => (
        <Tag color={isActive ? "success" : "error"}>
          {isActive ? "Hoạt động" : "Đã khoá"}
        </Tag>
      ),
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) => dayjs(date).format("DD/MM/YYYY"),
    },
    {
      title: "Thao tác",
      key: "action",
      render: (_: any, record: User) => (
        <Space>
          <Popconfirm
            title={
              record.isActive ? "Khoá tài khoản này?" : "Mở tài khoản này?"
            }
            onConfirm={() => toggleMutation.mutate(record.id)}
            okText="Xác nhận"
            cancelText="Huỷ"
          >
            <Button
              size="small"
              danger={record.isActive}
              icon={record.isActive ? <LockOutlined /> : <UnlockOutlined />}
            >
              {record.isActive ? "Khoá" : "Mở"}
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          Quản lý tài khoản
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Thêm tài khoản
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        loading={isLoading}
      />

      {/* Modal tạo user */}
      <Modal
        title="Thêm tài khoản mới"
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        confirmLoading={createMutation.isPending}
        okText="Tạo"
        cancelText="Huỷ"
      >
        <Form form={form} layout="vertical" onFinish={createMutation.mutate}>
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Vui lòng nhập username" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email" },
              { type: "email", message: "Email không hợp lệ" },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[
              { required: true, message: "Vui lòng nhập mật khẩu" },
              { min: 6, message: "Mật khẩu tối thiểu 6 ký tự" },
            ]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item
            label="Vai trò"
            name="role"
            rules={[{ required: true, message: "Vui lòng chọn vai trò" }]}
          >
            <Select>
              <Select.Option value="admin">Admin</Select.Option>
              <Select.Option value="technician">Kỹ thuật viên</Select.Option>
              <Select.Option value="customer">Khách hàng</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default UserListPage;
