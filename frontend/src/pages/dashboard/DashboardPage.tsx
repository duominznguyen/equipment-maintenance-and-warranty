import { Button, Result } from "antd";
import { useAuthStore } from "../../stores/auth.store";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Result
      status="success"
      title={`Chào mừng ${user?.username}!`}
      subTitle={`Role: ${user?.role}`}
      extra={<Button onClick={handleLogout}>Đăng xuất</Button>}
    />
  );
};

export default DashboardPage;
