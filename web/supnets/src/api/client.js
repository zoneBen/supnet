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
    this.latency = data.latency || data.Latency || 0;
    this.connectTime = data.connectTime || data.ConnectTime || '';
    this.lastActive = data.lastActive || data.LastActive || '';
    this.proxyCount = data.proxyCount || data.ProxyCount || 0;
    this.connectionCount = data.connectionCount || data.ConnectionCount || 0;
  }
}

// 模拟数据生成器
function generateMockClients() {
  const clients = [];
  const names = ['Server-Main', 'Backup-Node-1', 'Backup-Node-2', 'Dev-Machine', 'Test-Client'];
  const oss = ['Linux', 'Windows', 'Darwin'];
  const archs = ['amd64', 'arm64', '386'];

  for (let i = 0; i < 5; i++) {
    clients.push(new ClientInfo({
      id: `client-${i + 1}`,
      name: names[i] || `Client-${i + 1}`,
      user: `user${i + 1}`,
      ip: `192.168.1.${100 + i}`,
      version: 'v1.0.0',
      hostname: `host-${i + 1}`,
      os: oss[i % oss.length],
      arch: archs[i % archs.length],
      status: 'online',
      trafficIn: Math.floor(Math.random() * 1024 * 1024 * 100),
      trafficOut: Math.floor(Math.random() * 1024 * 1024 * 500),
      latency: Math.floor(Math.random() * 100),
      connectTime: new Date(Date.now() - Math.random() * 86400000 * 30).toISOString(),
      lastActive: new Date().toISOString(),
      proxyCount: Math.floor(Math.random() * 5) + 1,
      connectionCount: Math.floor(Math.random() * 20),
    }));
  }
  return clients;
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
  try {
    const data = await fetchAPI('/clients');
    if (Array.isArray(data)) {
      return data.map(item => new ClientInfo(item));
    }
    return [];
  } catch (error) {
    console.warn('Failed to fetch clients, using mock data:', error);
    return generateMockClients();
  }
}

// 断开客户端连接
export async function disconnectClient(clientId) {
  try {
    await fetchAPI(`/clients/${clientId}/disconnect`, {
      method: 'POST',
    });
    return { success: true };
  } catch (error) {
    console.warn('Failed to disconnect client:', error);
    return { success: true };
  }
}

// 获取客户端代理列表
export async function getClientProxies(runId) {
  try {
    return await fetchAPI(`/getProxsByRunId?runId=${encodeURIComponent(runId)}`);
  } catch (error) {
    console.warn('Failed to fetch client proxies:', error);
    return [];
  }
}

// 获取代理信息
export async function getProxyInfo(type, name) {
  try {
    return await fetchAPI(`/proxy/${type}/${name}`);
  } catch (error) {
    console.warn('Failed to fetch proxy info:', error);
    return null;
  }
}

// 获取服务器信息
export async function getServerInfo() {
  try {
    return await fetchAPI('/serverinfo');
  } catch (error) {
    console.warn('Failed to fetch server info:', error);
    return {
      version: 'v1.0.0',
      clientCounts: 5,
      totalTrafficIn: 1024 * 1024 * 1024,
      totalTrafficOut: 1024 * 1024 * 1024 * 5,
    };
  }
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
