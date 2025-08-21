import React, { useEffect, useState } from "react";
import { FaFolder, FaFolderOpen, FaServer } from "react-icons/fa";

// function NetworkStructure() {
//   return <h1>Network Structure Page</h1>;
// }

// export default NetworkStructure;

const buildTree = (data) => {
  const root = {};
  data.forEach(({ location, deviceName, serialNumber }) => {
    const [country, city, dc] = location.split("/");
    root[country] = root[country] || {};
    root[country][city] = root[country][city] || {};
    root[country][city][dc] = root[country][city][dc] || [];
    root[country][city][dc].push({ deviceName, serialNumber });
  });
  return root;
};

const TreeNode = ({ label, children }) => {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!children;

  return (
    <li>
      <div
        style={{ cursor: hasChildren ? "pointer" : "default" }}
        onClick={() => hasChildren && setExpanded((prev) => !prev)}
      >
        {hasChildren && (expanded ? <FaFolderOpen /> : <FaFolder />)}{" "}
        {!hasChildren && <FaServer />}
        {label}
      </div>
      {hasChildren && expanded && <ul>{children}</ul>}
    </li>
  );
};

const renderTree = (nodes) =>
  Object.entries(nodes).map(([key, value]) => {
    if (Array.isArray(value)) {
      return (
        <TreeNode key={key} label={key}>
          {value.map((device, i) => (
            <TreeNode
              key={`${key}-${i}`}
              label={`${device.deviceName} (${device.serialNumber})`}
            />
          ))}
        </TreeNode>
      );
    }
    return (
      <TreeNode key={key} label={key}>
        {renderTree(value)}
      </TreeNode>
    );
  });

export default function NetworkStructure() {
  const [treeData, setTreeData] = useState({});

  useEffect(() => {
    fetch("/nwdevices.json")
      .then((res) => res.json())
      .then((data) => setTreeData(buildTree(data)));
  }, []);

  return (
    <div>
      <h3>Network Structure</h3>
      <ul>{renderTree(treeData)}</ul>
    </div>
  );
}
