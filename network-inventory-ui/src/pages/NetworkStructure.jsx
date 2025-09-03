import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Container,
  CircularProgress,
  Box,
  Chip,
  Avatar,
  Divider,
  Grid,
  Paper
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import WifiIcon from '@mui/icons-material/Wifi';
import WifiOffIcon from '@mui/icons-material/WifiOff';

const statusColor = (status) => {
  if (!status) return 'default';
  switch (status.toLowerCase()) {
    case 'online':
      return 'success';
    case 'offline':
      return 'error';
    case 'under maintenance':
      return 'warning'; 
    default:
      return 'default';
  }
};

// Convert milliseconds → d/h/m
const formatUptime = (ms) => {
  if (!ms) return 'N/A';
  const totalSec = Math.floor(parseInt(ms, 10) / 1000);
  const days = Math.floor(totalSec / (3600 * 24));
  const hours = Math.floor((totalSec % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  return `${days}d ${hours}h ${minutes}m`;
};

const isSwitch = (device) => {
  const name = (device.deviceName || '').toLowerCase();
  const desc = (device.description || '').toLowerCase();
  return name.includes('switch') || desc.includes('switch') || desc.includes('catalyst');
};

const isTest = (device) => {
  const name = (device.deviceName || '').toLowerCase();
  const desc = (device.description || '').toLowerCase();
  return name.includes('test') || desc.includes('test');
};

const DeviceDashboard = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:9000/devices')
      .then((res) => {
        setDevices(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching devices:', err);
        setLoading(false);
      });
  }, []);

  // Split into three categories
  const testDevices = devices.filter(isTest);
  const switchDevices = devices.filter((d) => !isTest(d) && isSwitch(d));
  const otherDevices = devices.filter((d) => !isTest(d) && !isSwitch(d));

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
        📡 Device Dashboard
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : devices.length === 0 ? (
        <Typography align="center" color="text.secondary">
          No devices found.
        </Typography>
      ) : (
        <>
          <CategoryAccordion title="🧪 Test Devices" devices={testDevices} />
          <CategoryAccordion title="🗲 Switches" devices={switchDevices} />
          <CategoryAccordion title="💻 Other Devices" devices={otherDevices} />
        </>
      )}
    </Container>
  );
};

const CategoryAccordion = ({ title, devices }) => (
  <Accordion sx={{ mb: 2, borderRadius: 2, boxShadow: 3 }}>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        {title} ({devices.length})
      </Typography>
    </AccordionSummary>
    <AccordionDetails>
      {devices.length === 0 ? (
        <Typography color="text.secondary">No devices in this category.</Typography>
      ) : (
        devices.map((device) => <DeviceCard key={device.deviceId} device={device} />)
      )}
    </AccordionDetails>
  </Accordion>
);

const DeviceCard = ({ device }) => (
  <Accordion sx={{ mb: 1, borderRadius: 2, boxShadow: 1 }}>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Grid container alignItems="center" spacing={2}>
        <Grid item>
          <Avatar
            sx={{
              bgcolor:
              statusColor(device.status) === 'success'
                ? 'green'
                : statusColor(device.status) === 'error'
                ? 'red'
                : statusColor(device.status) === 'warning'
                ? 'orange'
                : 'grey',
              width: 40,
              height: 40
            }}
          >
            {device.status?.toLowerCase() === 'online'
              ? <WifiIcon />
              : <WifiOffIcon />}
          </Avatar>
        </Grid>
        <Grid item xs>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {device.deviceName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {device.ipAddress}
          </Typography>
        </Grid>
        <Grid item>
          <Chip
            label={device.status || 'Unknown'}
            color={statusColor(device.status)}
            size="small"
            sx={{ fontWeight: 'bold' }}
          />
        </Grid>
      </Grid>
    </AccordionSummary>
    <AccordionDetails>
      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
        <Typography sx={{ mb: 1 }}>
          <strong>Description:</strong> {device.description || 'N/A'}
        </Typography>
        <Typography sx={{ mb: 1 }}>
          <strong>Uptime:</strong> {formatUptime(device.timeUp)}
        </Typography>
        <Typography sx={{ mb: 1 }}>
          <strong>IP Address:</strong> {device.ipAddress}
        </Typography>
        <Typography>
          <strong>Location</strong> {device.location}
        </Typography>
      </Paper>
    </AccordionDetails>
  </Accordion>
);

export default DeviceDashboard;
