import { useState } from 'react'
import { Layout, Menu, Avatar, Dropdown, theme } from 'antd'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import {
  AlertOutlined,
  CalendarOutlined,
  LogoutOutlined,
  UserOutlined,
  LaptopOutlined,
  FileProtectOutlined,
} from '@ant-design/icons'
import { useAuthStore } from '../../stores/auth.store'

const { Header, Sider, Content } = Layout

const CustomerLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuthStore()
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken()

  const menuItems = [
    { key: '/my-devices', icon: <LaptopOutlined />, label: 'Thiết bị của tôi' },
    { key: '/my-warranties', icon: <FileProtectOutlined />, label: 'Bảo hành của tôi' },
    { key: '/my-tickets', icon: <AlertOutlined />, label: 'Ticket của tôi' },
    { key: '/my-schedules', icon: <CalendarOutlined />, label: 'Lịch bảo trì' },
  ]

  const userMenuItems = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      danger: true,
      onClick: () => { logout(); navigate('/login') }
    }
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} style={{ background: colorBgContainer }}>
        <div style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: collapsed ? 12 : 16,
          fontWeight: 'bold',
          color: '#1677ff',
          padding: '0 16px',
          borderBottom: '1px solid #f0f0f0'
        }}>
          {collapsed ? 'EMS' : 'Khách hàng'}
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0 }}
        />
      </Sider>

      <Layout>
        <Header style={{
          background: colorBgContainer,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '0 24px',
          borderBottom: '1px solid #f0f0f0'
        }}>
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar icon={<UserOutlined />} style={{ background: '#faad14' }} />
              <span>{user?.username}</span>
            </div>
          </Dropdown>
        </Header>

        <Content style={{ margin: 24 }}>
          <div style={{
            padding: 24,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            minHeight: 360,
          }}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default CustomerLayout