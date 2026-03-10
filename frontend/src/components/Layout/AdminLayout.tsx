import { useState } from "react";
import { Layout, Menu, Avatar, Dropdown, theme } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  DashboardOutlined,
  UserOutlined,
  ToolOutlined,
  FileProtectOutlined,
  AlertOutlined,
  CalendarOutlined,
  InboxOutlined,
  BarChartOutlined,
  LogoutOutlined,
  TeamOutlined,
  LaptopOutlined,
} from "@ant-design/icons";
import { useAuthStore } from "../../stores/auth.store";

const { Header, Sider, Content } = Layout;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const menuItems = [
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "users",
      icon: <TeamOutlined />,
      label: "Người dùng",
      children: [
        { key: "/customers", icon: <UserOutlined />, label: "Khách hàng" },
        { key: "/technicians", icon: <ToolOutlined />, label: "Kỹ thuật viên" },
      ],
    },
    {
      key: "/devices",
      icon: <LaptopOutlined />,
      label: "Thiết bị",
    },
    {
      key: "/warranty-contracts",
      icon: <FileProtectOutlined />,
      label: "Hợp đồng bảo hành",
    },
    {
      key: "/tickets",
      icon: <AlertOutlined />,
      label: "Ticket sự cố",
    },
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
    {
      key: "warehouse",
      icon: <InboxOutlined />,
      label: "Kho linh kiện",
      children: [
        { key: "/parts", label: "Danh mục linh kiện" },
        { key: "/part-imports", label: "Nhập kho" },
        { key: "/part-exports", label: "Xuất kho" },
      ],
    },
    {
      key: "/reports",
      icon: <BarChartOutlined />,
      label: "Báo cáo",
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
          {collapsed ? "EMS" : "Quản lý Thiết bị"}
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={["users", "warehouse"]}
          items={menuItems}
          onClick={({ key }) => {
            if (!["users", "warehouse"].includes(key)) {
              navigate(key);
            }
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
                style={{ background: "#1677ff" }}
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

export default AdminLayout;
