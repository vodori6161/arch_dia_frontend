
//Backend Url
const API_URL = "http://localhost:9000";
//SNMP url
const SNMP_URL = "http://localhost:4000";
// User login
export async function loginUser(userDto) {
    const response = await fetch(`${API_URL}/user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(userDto)
    });
    if (!response.ok) {
        console.log("Error logging in user");
    }
    return response.json();
}

// Admin login
export async function loginAdmin(adminUserDto) {
    const response = await fetch(`${API_URL}/admin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(adminUserDto)
    });
    if (!response.ok) {
        console.log("Error logging in admin");
    }
    return response.json();
}

// Logout
export async function logout() {
    const response = await fetch(`${API_URL}/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include"
    });
    if (!response.ok) {
        console.log("Error logging out");
    }
    return response.json();
}



export async function searchDevice(ipAddress) {
    const response = await fetch(`${API_URL}/search-device/${ipAddress}`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
       console.log("Error fetching device");
    }

    return response.json();
}

export async function listofDevices(){
    const response = await fetch(`${API_URL}/devices`,{
        method: "GET",
        credentials: "include", 
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
       console.log("Error fetching devices");
    }

    return response.json();
}

export async function listofRecycledDevices(){
    const response = await fetch(`${API_URL}/recycled-devices`,{
        method:"GET",
        credentials: "include", 
        headers:{
            "Content-Type":"application/json"
        }
    });

    if (!response.ok) {
        console.log("Error fetching recycled devices");
    }

    return response.json();
}

export async function addDevice(addedData) {
    const response = await fetch(`${API_URL}/add-device`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include", 
        body: JSON.stringify(addedData)
    });
    if (!response.ok) {
        console.log("Error adding device");
    }
    return response.json();
}

export async function updateDevice(ipAddress, updatedData) {
    const response = await fetch(`${API_URL}/update-device/${ipAddress}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include", 
        body: JSON.stringify(updatedData)
    });

    if (!response.ok) {
        console.log("Error updating device");
    }

    return response.json();
}

export async function deleteDevice(ipAddress) {
    const response = await fetch(`${API_URL}/delete-device/${ipAddress}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include", 
    });

    if (!response.ok) {
        console.log("Error deleting device");
    }

    return response.json();
}

export async function recycledDevice(){
    const response = await fetch(`${API_URL}/recycled-device`,{
        method:"GET",
         headers: {
            "Content-Type": "application/json"
        },
        credentials: "include", 

    });
     if (!response.ok) {
        console.log("Error deleting device");
    }

    return response.json();
}

export async function restoreDevice(ipAddress) {
  const response = await fetch(`${API_URL}/${ipAddress}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: "include", 
  });
  return response.json();
}

export async function scanAllDevices(cidr) {
    const response = await fetch(`${SNMP_URL}/alldevices`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
        body: JSON.stringify({ cidr })
    });
    if (!response.ok) {
        throw new Error("Error scanning devices");
    }
    return response.json();
}

// Get info for a single device by IP
export async function getDeviceInfo(ip) {
    const response = await fetch(`${SNMP_URL}/device`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
        body: JSON.stringify({ ip })
    });
    if (!response.ok) {
        console.log("Error fetching device info");
    }
    return response.json();
}

// Network Admin login
export async function loginNetworkAdmin(networkAdminDto) {
    const response = await fetch(`http://localhost:9000/networkadmin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(networkAdminDto)
    });
    if (!response.ok) {
        console.log("Error logging in network admin");
    }
    return response.json();
}


// Add Admin
export async function addAdmin(adminUserDto) {
    const response = await fetch(`${API_URL}/add-admin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
        body: JSON.stringify(adminUserDto)
    });
    if (!response.ok) {
        console.log("Error adding admin");
    }
    return response.json();
}

export async function restoreDeviceByIp(ipAddress) {
    const response = await fetch(`${API_URL}/restore-device/${ipAddress}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
    });
    if (!response.ok) {
        console.log("Error restoring device by IP");
    }
    return response.json();
}


// In your API service file
export async function getLogDevices() {
  const response = await fetch(`${API_URL}/list-of-log-devices`, {
    method: "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json" }
  });

  if (!response.ok) {
    console.log("Error fetching log devices");
  }

  return response.json();
}
