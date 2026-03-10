import { useState } from "react";
import { Layout, Menu, Avatar, Dropdown, theme } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  ToolOutlined,
  CalendarOutlined,
  InboxOutlined,
  LogoutOutlined,
  UserOutlined,
  LaptopOutlined,
} from "@ant-design/icons";
import { useAuthStore } from "../../stores/auth.store";

const { Header, Sider, Content } = Layout;

const TechnicianLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const menuItems = [
    {
      key: "/maintenance-requests",
      icon: <ToolOutlined />,
      label: "Phiếu bảo trì",
    },
    {
      key: "/maintenance-schedules",
      icon: <CalendarOutlined />,
      label: "Lịch bảo trì",
    },
    { key: "/devices", icon: <LaptopOutlined />, label: "Thiết bị" },
    {
      key: "warehouse",
      icon: <InboxOutlined />,
      label: "Kho linh kiện",
      children: [
        { key: "/parts", label: "Danh mục linh kiện" },
        { key: "/part-exports", label: "Xuất kho" },
      ],
    },
  ];

  const userMenuItems = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Đăng xuất",
      danger: true,
      onClick: () => {
        logout();
        navigate("/login");
      },
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        style={{ background: colorBgContainer }}
      >
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: collapsed ? 12 : 16,
            fontWeight: "bold",
            color: "#1677ff",
            padding: "0 16px",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          {collapsed ? "EMS" : "Kỹ thuật viên"}
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={["warehouse"]}
          items={menuItems}
          onClick={({ key }) => {
            if (key !== "warehouse") navigate(key);
          }}
          style={{ borderRight: 0 }}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            background: colorBgContainer,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            padding: "0 24px",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Avatar
                icon={<UserOutlined />}
                style={{ background: "#52c41a" }}
              />
              <span>{user?.username}</span>
            </div>
          </Dropdown>
        </Header>

        <Content style={{ margin: 24 }}>
          <div
            style={{
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              minHeight: 360,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default TechnicianLayout;
