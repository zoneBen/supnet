import request from '@/utils/request';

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
    this.machineAlias = data.machineAlias || data.MachineAlias || '';
    this.networkInfo = data.networkInfo || data.NetworkInfo || null;
  }
}

// 旧 API（GeneralResponse 格式，兼容 dashboard API）
async function fetchAPI(path, options = {}) {
  const baseURL = '/api';
  const method = (options.method || 'GET').toUpperCase();
  let url = `${baseURL}${path}`;

  if (method === 'GET') {
    const sep = url.includes('?') ? '&' : '?';
    url += `${sep}_t=${Date.now()}`;
  }

  const token = localStorage.getItem('supnet_token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    headers,
    ...options,
  });

  if (response.status === 401) {
    localStorage.removeItem('supnet_token');
    localStorage.removeItem('supnet_user');
    if (window.location.pathname !== '/static/login') {
      window.location.href = '/static/login';
    }
    throw new Error('未授权，请重新登录');
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  // 首先读取响应文本
  const text = await response.text();

  try {
    // 尝试解析为 JSON
    const data = JSON.parse(text);

    // 检查是否是 GeneralResponse 包装的响应
    // GeneralResponse 结构通常包含 Code 和 Msg 字段
    if (data && typeof data.Code === 'number' && data.Msg !== undefined) {
      // 如果 Msg 是字符串，尝试再解析为 JSON
      if (typeof data.Msg === 'string') {
        try {
          return JSON.parse(data.Msg);
        } catch {
          // 如果解析失败，返回原始的 Msg
          return data.Msg;
        }
      }
      // 否则直接返回 Msg
      return data.Msg;
    }

    // 不是 GeneralResponse 包装，直接返回数据
    return data;
  } catch {
    if (typeof text === 'string' && text.trim()) {
      return {
        rawText: text,
        parsed: false
      };
    }

    return {};
  }
}

// 获取客户端列表
export async function getClientList(params = {}) {
  let url = '/clients';
  const queryParams = new URLSearchParams();
  if (params.page) queryParams.set('page', params.page);
  if (params.pageSize) queryParams.set('pageSize', params.pageSize);
  const qs = queryParams.toString();
  if (qs) url += '?' + qs;

  const data = await fetchAPI(url);

  // 分页响应格式: { data: [], total: N, page: N, pageSize: N }
  if (data && !Array.isArray(data) && data.data && Array.isArray(data.data)) {
    return {
      data: data.data.map(item => new ClientInfo(item)),
      total: data.total || 0,
      page: data.page || 1,
      pageSize: data.pageSize || 20
    };
  }

  // 兼容旧的数组格式
  if (Array.isArray(data)) {
    const list = data.map(item => new ClientInfo(item));
    if (params.page && params.pageSize) {
      return { data: list, total: list.length, page: 1, pageSize: list.length };
    }
    return list;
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

// 新 API（标准 {code, msg, data} 格式，使用 axios）
const clientApiV2 = {
  // 客户端详情
  getClientDetail: async (id) => {
    const res = await request.get(`/clients/${id}`);
    return res;
  },

  // 客户端代理列表（分页）
  getClientProxiesV2: async (id, params = {}) => {
    const res = await request.get(`/clients/${id}/proxies`, { params });
    return res;
  },

  // 添加代理
  addClientProxy: async (id, data) => {
    const res = await request.post(`/clients/${id}/proxies`, data);
    return res.data;
  },

  // 删除代理
  deleteClientProxy: async (id, name) => {
    const res = await request.delete(`/clients/${id}/proxies/${encodeURIComponent(name)}`);
    return res.data;
  },

  // 系统指标
  getSystemMetrics: async () => {
    const res = await request.get('/system/metrics');
    return res;
  }
};

// 导出供页面直接使用的 API 对象
export const clientApi = {
  getList: getClientList,
  disconnect: disconnectClient,
  getClientProxies,
  getProxyByType: () => Promise.resolve([]),
  getProxyInfo,
  getServerInfo,
  // Shell 功能接口
  execShellCmd: async (clientId, command, args = []) => {
    return await fetchAPI(`/clients/${clientId}/shell/exec`, {
      method: 'POST',
      body: JSON.stringify({ command, args }),
    });
  },
  getShellOutput: async (clientId, sessionId) => {
    return await fetchAPI(`/clients/${clientId}/shell/output?sessionID=${sessionId}`);
  },
  getShellSessions: async (clientId) => {
    return await fetchAPI(`/clients/${clientId}/shell/sessions`);
  },
  sendShellInput: async (clientId, sessionId, input) => {
    return await fetchAPI(`/clients/${clientId}/shell/input`, {
      method: 'POST',
      body: JSON.stringify({ sessionID: sessionId, input: input }),
    });
  },
  resizeShell: async (clientId, sessionId, rows, cols) => {
    return await fetchAPI(`/clients/${clientId}/shell/resize`, {
      method: 'POST',
      body: JSON.stringify({ sessionID: sessionId, rows: rows, cols: cols }),
    });
  },
  // v2 新接口
  getClientDetail: clientApiV2.getClientDetail,
  getClientProxiesV2: clientApiV2.getClientProxiesV2,
  addClientProxy: clientApiV2.addClientProxy,
  deleteClientProxy: clientApiV2.deleteClientProxy,
  getSystemMetrics: clientApiV2.getSystemMetrics,
};

export default clientApi;
