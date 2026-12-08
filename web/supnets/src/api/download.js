import request from '@/utils/request';

// 向客户端下发下载任务
export async function startDownload(clientId, payload) {
  const res = await request.post(`/clients/${clientId}/download`, payload);
  return res.data;
}

// 获取下载任务列表
export async function getDownloadTasks(clientId) {
  const res = await request.get('/downloads', {
    params: clientId ? { clientId } : {}
  });
  return res.data || [];
}

export default { startDownload, getDownloadTasks };
