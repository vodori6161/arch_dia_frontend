
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import {  FaNetworkWired, FaPlusCircle, FaServer, FaSearch, FaTrashAlt, FaRecycle } from 'react-icons/fa';
import {useRole} from '../context/RoleContext'
       
import { logout } from '../service/api';
import './Sidebar.css';


function Sidebar() {
  const navigate = useNavigate();
  const { role } = useRole();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {}
    navigate('/');
  };

  return (
    <nav className="sidebar">
      <h2 className="sidebar-title">🌐 Network Dashboard</h2>
      <ul className="sidebar-list">
        <li>
          <Link to="/network-structure">
            <FaNetworkWired className="sidebar-icon" />
            Network Structure
          </Link>
        </li>
        <li>
          <Link to="/device-details">
            <FaServer className="sidebar-icon" />
            Device Details
          </Link>
        </li>
        <li>
          <Link to="/search-device">
            <FaSearch className="sidebar-icon" />
            Search Device
          </Link>
        </li>
        {/* Admin and Network Admin features */}
        {(role === 'admin' || role === 'networkadmin') && <>
          {role === 'networkadmin' && (
            <li>
              <Link to="/add-admin">
                <FaPlusCircle className="sidebar-icon" />
                Add Admin
              </Link>
            </li>
          )}
          <li>
            <Link to="/add-devices">
              <FaPlusCircle className="sidebar-icon" />
              Add Devices
            </Link>
          </li>
          <li>
            <Link to="/update-device">
              <FaServer className="sidebar-icon" />
              Update Device
            </Link>
          </li>
          <li>
            <Link to="/delete-device">
              <FaTrashAlt className="sidebar-icon" />
              Delete Device
            </Link>
          </li>
          <li>
            <Link to="/recycled-device">
              <FaRecycle className="sidebar-icon" />
              Recycled Devices
            </Link>
          </li>
        </>}
        <li>
          <button onClick={handleLogout} style={{background:'none',border:'none',color:'white',display:'flex',alignItems:'center',cursor:'pointer',padding:'10px',borderRadius:'6px',width:'100%'}}>
            <FaSignOutAlt className="sidebar-icon" /> Logout
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;
