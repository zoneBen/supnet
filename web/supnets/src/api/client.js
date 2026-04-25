// ClientInfo 客户端信息
export class ClientInfo {
  constructor(data = {}) {
    this.id = data.id || data.ID || '';
    this.name = data.name || data.Name || '';
    this.user = data.user || data.User || '';
    this.ip = data.ip || data.IP || '';
    this.version = data.version || data.Version || '';
    this.hostname = data.hostname || data.Hostname || '';
    this.os = data.os || data.Os || data.OS || '';
    this.arch = data.arch || data.Arch || '';
    this.status = data.status || data.Status || 'offline';
    this.trafficIn = data.trafficIn || data.TrafficIn || 0;
    this.trafficOut = data.trafficOut || data.TrafficOut || 0;
    this.lastHeartbeatMs = data.lastHeartbeatMs || data.LastHeartbeatMs || 0;
    this.connectTime = data.connectTime || data.ConnectTime || '';
    this.lastActive = data.lastActive || data.LastActive || '';
    this.proxyCount = data.proxyCount || data.ProxyCount || 0;
    this.connectionCount = data.connectionCount || data.ConnectionCount || 0;
    this.machineCode = data.machineCode || data.MachineCode || '';
  }
}


// API 调用
async function fetchAPI(path, options = {}) {
  const baseURL = '/api';
  const url = `${baseURL}${path}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// 获取客户端列表
export async function getClientList() {
  const data = await fetchAPI('/clients');
  if (Array.isArray(data)) {
    return data.map(item => new ClientInfo(item));
  }
  return [];
}

// 断开客户端连接
export async function disconnectClient(clientId) {
  await fetchAPI(`/clients/${clientId}/disconnect`, {
    method: 'POST',
  });
  return { success: true };
}

// 获取客户端代理列表
export async function getClientProxies(runId) {
  return await fetchAPI(`/getProxsByRunId?runId=${encodeURIComponent(runId)}`);
}

// 获取代理信息
export async function getProxyInfo(type, name) {
  return await fetchAPI(`/proxy/${type}/${name}`);
}

// 获取服务器信息
export async function getServerInfo() {
  return await fetchAPI('/serverinfo');
}

// 导出供页面直接使用的 API 对象
export const clientApi = {
  getList: getClientList,
  disconnect: disconnectClient,
  getClientProxies,
  getProxyByType: () => Promise.resolve([]),
  getProxyInfo,
  getServerInfo,
};

export default clientApi;
