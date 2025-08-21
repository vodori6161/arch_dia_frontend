import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AddDevices from "./AddDevices";

// AddDevices.test.jsx

describe("AddDevices", () => {
  test("renders all form fields and button", () => {
    render(<AddDevices />);
    expect(screen.getByLabelText(/Device Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Serial Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/IP Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Location/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Add Device/i })).toBeInTheDocument();
  });

  test("updates input fields on change", () => {
    render(<AddDevices />);
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Router1" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN123" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Router" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "192.168.1.1" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Lab" } });
    expect(screen.getByLabelText(/Device Name/i).value).toBe("Router1");
    expect(screen.getByLabelText(/Serial Number/i).value).toBe("SN123");
    expect(screen.getByLabelText(/Type/i).value).toBe("Router");
    expect(screen.getByLabelText(/IP Address/i).value).toBe("192.168.1.1");
    expect(screen.getByLabelText(/Location/i).value).toBe("Lab");
  });

  test("shows success message on valid IPv4 submit", () => {
    render(<AddDevices />);
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Router1" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN123" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Router" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "192.168.1.1" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Lab" } });
    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));
    expect(screen.getByText(/Device added successfully!/i)).toBeInTheDocument();
  });

  test("shows success message on valid IPv6 submit", () => {
    render(<AddDevices />);
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Router2" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN456" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Switch" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "2001:0db8:85a3:0000:0000:8a2e:0370:7334" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Office" } });
    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));
    expect(screen.getByText(/Device added successfully!/i)).toBeInTheDocument();
  });

  test("shows error message on invalid IP submit", () => {
    render(<AddDevices />);
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Router3" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN789" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Firewall" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "invalid_ip" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "HQ" } });
    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));
    expect(screen.getByText(/Please enter a valid IPv4 or IPv6 address./i)).toBeInTheDocument();
  });

  test("form resets after successful submit", () => {
    render(<AddDevices />);
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Router1" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN123" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Router" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "192.168.1.1" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Lab" } });
    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));
    expect(screen.getByLabelText(/Device Name/i).value).toBe("");
    expect(screen.getByLabelText(/Serial Number/i).value).toBe("");
    expect(screen.getByLabelText(/Type/i).value).toBe("");
    expect(screen.getByLabelText(/IP Address/i).value).toBe("");
    expect(screen.getByLabelText(/Location/i).value).toBe("");
  });

  test("error message disappears after correcting IP", () => {
    render(<AddDevices />);
    fireEvent.change(screen.getByLabelText(/Device Name/i), { target: { value: "Router3" } });
    fireEvent.change(screen.getByLabelText(/Serial Number/i), { target: { value: "SN789" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "Firewall" } });
    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "invalid_ip" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "HQ" } });
    fireEvent.click(screen.getByRole("button", { name: /Add Device/i }));
    expect(screen.getByText(/Please enter a valid IPv4 or IPv6 address./i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/IP Address/i), { target: { value: "192.168.1.1" } });
    expect(screen.queryByText(/Please enter a valid IPv4 or IPv6 address./i)).not.toBeInTheDocument();
  });
});