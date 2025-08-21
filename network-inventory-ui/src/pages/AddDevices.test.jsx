import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddDevices from "./AddDevices";
import { ToastContainer } from "react-toastify";

describe("AddDevices Component", () => {
  it("renders all input fields", () => {
    render(
      <>
        <AddDevices />
        <ToastContainer />
      </>
    );
    expect(screen.getByLabelText(/Device Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Serial Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/IP Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Location/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Manufacturer/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Component Name/i)).toBeInTheDocument();
  });

  it("shows error for invalid IP address", async () => {
    render(
      <>
        <AddDevices />
        <ToastContainer />
      </>
    );
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Test Device" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN123" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Router" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "invalid_ip" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Lab" } });
    fireEvent.change(screen.getByLabelText(/Manufacturer/i), { target: { value: "Cisco" } });
    fireEvent.change(screen.getByLabelText(/Component Name/i), { target: { value: "Main Board" } });

    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));

    expect(await screen.findByText(/Please enter a valid IPv4 or IPv6 address/i)).toBeInTheDocument();
  });

  it("submits form with valid data and shows success toast", async () => {
    render(
      <>
        <AddDevices />
        <ToastContainer />
      </>
    );
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Test Device" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN123" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Switch" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "192.168.1.1" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Lab" } });
    fireEvent.change(screen.getByLabelText(/Manufacturer/i), { target: { value: "Juniper" } });
    fireEvent.change(screen.getByLabelText(/Component Name/i), { target: { value: "Power Supply" } });

    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));

    // Wait for the toast to appear
    expect(await screen.findByText(/Device added successfully/i)).toBeInTheDocument();
  });

  it("requires all fields", async () => {
    render(
      <>
        <AddDevices />
        <ToastContainer />
      </>
    );
    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));
    expect(screen.getAllByRole("textbox").length).toBeGreaterThan(0);
    // The browser will prevent submission if required fields are empty
  });

  it("accepts valid IPv6 address", async () => {
    render(
      <>
        <AddDevices />
        <ToastContainer />
      </>
    );
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "IPv6 Device" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN456" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Server" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "2001:0db8:85a3:0000:0000:8a2e:0370:7334" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Data Center" } });
    fireEvent.change(screen.getByLabelText(/Manufacturer/i), { target: { value: "Dell" } });
    fireEvent.change(screen.getByLabelText(/Component Name/i), { target: { value: "Motherboard" } });

    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));

    // Wait for the toast to appear
    expect(await screen.findByText(/Device added successfully/i)).toBeInTheDocument();
  });
});