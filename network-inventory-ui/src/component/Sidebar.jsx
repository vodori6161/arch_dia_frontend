import { useNavigate, NavLink } from 'react-router-dom';
import {
  FaSignOutAlt,
  FaNetworkWired,
  FaPlusCircle,
  FaServer,
  FaSearch,
  FaTrashAlt,
  FaRecycle,
  FaGlobe,
  FaClipboardList // <-- new icon for Audit
} from 'react-icons/fa';
import { useRole } from '../context/RoleContext';
import { logout } from '../service/api';
import './Sidebar.css';

function Sidebar() {
  const navigate = useNavigate();
  const { role } = useRole();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      console.error('Logout failed:', e);
    }
    navigate('/');
  };

  return (
    <nav className="sidebar">
      <h2 className="sidebar-title">📡 Network Dashboard</h2>
      <ul className="sidebar-list">
        <li>
          <NavLink
            to="/network-structure"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <FaNetworkWired className="sidebar-icon" />
            Network Structure
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/device-details"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <FaServer className="sidebar-icon" />
            Device Details
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/search-device"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <FaSearch className="sidebar-icon" />
            Search Device
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/device-map"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <FaGlobe className="sidebar-icon" />
            Device Map
          </NavLink>
        </li>

        {/* Admin and Network Admin features */}
        {(role === 'admin' || role === 'networkadmin') && (
          <>
            {role === 'networkadmin' && (
              <li>
                <NavLink
                  to="/add-admin"
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  <FaPlusCircle className="sidebar-icon" />
                  Add Admin
                </NavLink>
              </li>
            )}
            <li>
              <NavLink
                to="/add-devices"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                <FaPlusCircle className="sidebar-icon" />
                Add Devices
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/update-device"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                <FaServer className="sidebar-icon" />
                Update Device
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/delete-device"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                <FaTrashAlt className="sidebar-icon" />
                Delete Device
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/recycled-device"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                <FaRecycle className="sidebar-icon" />
                Recycled Devices
              </NavLink>
            </li>
            {/* New Audit Page link */}
            <li>
              <NavLink
                to="/audit"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                <FaClipboardList className="sidebar-icon" />
                Audit Logs
              </NavLink>
            </li>
          </>
        )}

        <li>
          <button
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              padding: '10px 16px',
              borderRadius: '6px',
              width: '100%',
              textAlign: 'left'
            }}
          >
            <FaSignOutAlt className="sidebar-icon" /> Logout
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;