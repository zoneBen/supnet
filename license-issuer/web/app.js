(function () {
  'use strict';

  const SESSION_KEY = 'supnet-issuer-key';
  const state = {
    keyInfo: null,
    sessionKey: sessionStorage.getItem(SESSION_KEY) || '',
    records: [],
    lastIssue: null,
    activeTab: 'issue'
  };

  const $ = (id) => document.getElementById(id);
  const qsa = (selector) => Array.from(document.querySelectorAll(selector));

  function toast(message, isError) {
    const el = $('toast');
    el.textContent = message;
    el.classList.toggle('error', Boolean(isError));
    el.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  async function api(path, options) {
    const response = await fetch(path, options);
    const text = await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: text };
      }
    }
    if (!response.ok) {
      throw new Error((data && data.error) || `请求失败 (${response.status})`);
    }
    return data;
  }

  function postJSON(path, body) {
    return api(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    });
  }

  function randomHex(bytes) {
    const buf = new Uint8Array(bytes);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(buf);
    } else {
      for (let i = 0; i < buf.length; i += 1) buf[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(buf, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  function generateLicenseId() {
    const now = new Date();
    const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    return `SUPNET-${date}-${randomHex(3).toUpperCase()}`;
  }

  function formatDate(ts) {
    if (!ts) return '永久';
    return new Date(ts * 1000).toLocaleString();
  }

  function formatDay(ts) {
    if (!ts) return '永久';
    return new Date(ts * 1000).toLocaleDateString();
  }

  function isExpired(record) {
    return Boolean(record && record.expiresAt && Date.now() / 1000 > record.expiresAt);
  }

  function expiryLabel(record) {
    if (!record || !record.expiresAt) return '永久';
    if (isExpired(record)) return '已过期';
    const days = Math.ceil((record.expiresAt - Date.now() / 1000) / 86400);
    return `${formatDay(record.expiresAt)}（${days} 天）`;
  }

  function setKeyStatus() {
    const dot = $('keyDot');
    const text = $('keyStatusText');
    if (state.keyInfo && state.keyInfo.keyId) {
      dot.classList.add('ready');
      const source = state.keyInfo.source === 'server' ? '进程密钥' : '会话密钥';
      text.textContent = `${source} · Key ID ${state.keyInfo.keyId}`;
    } else {
      dot.classList.remove('ready');
      text.textContent = '未加载签发密钥';
    }
    $('keyIdValue').textContent = (state.keyInfo && state.keyInfo.keyId) || '—';
    $('publicKeyValue').textContent = (state.keyInfo && state.keyInfo.publicKey) || '—';
    $('keySourceValue').textContent = state.keyInfo ? (state.keyInfo.source === 'server' ? '启动参数 / 环境变量' : '当前浏览器会话') : '—';
    if (state.keyInfo && state.keyInfo.publicKey) {
      $('verifyPublicKey').value = state.keyInfo.publicKey;
    }
  }

  async function loadServerKey() {
    try {
      const info = await api('/api/key');
      if (state.sessionKey) {
        const derived = await postJSON('/api/key', { privateKey: state.sessionKey });
        state.keyInfo = derived;
        $('privateKey').value = state.sessionKey;
      } else if (info && info.publicKey) {
        state.keyInfo = info;
        $('privateKey').value = '';
      } else {
        state.keyInfo = null;
      }
    } catch (err) {
      state.keyInfo = null;
      state.sessionKey = '';
      sessionStorage.removeItem(SESSION_KEY);
      $('privateKey').value = '';
      toast(err.message, true);
    }
    setKeyStatus();
  }

  function applyTab(tab) {
    state.activeTab = tab;
    qsa('.tab').forEach((button) => button.classList.toggle('active', button.dataset.tab === tab));
    qsa('.panel').forEach((panel) => panel.classList.toggle('active', panel.id === `panel-${tab}`));
    if (tab === 'records') {
      loadRecords();
    }
  }

  async function loadRecords() {
    try {
      const data = await api('/api/records');
      state.records = (data && data.records) || [];
      renderRecords();
    } catch (err) {
      toast(err.message, true);
    }
  }

  function renderRecords() {
    const body = $('recordsBody');
    body.replaceChildren();
    $('recordsEmpty').hidden = state.records.length > 0;
    for (const record of state.records) {
      const tr = document.createElement('tr');

      const first = document.createElement('td');
      const customer = document.createElement('div');
      customer.className = 'primary-cell';
      customer.textContent = record.customer || '未填写客户';
      const id = document.createElement('span');
      id.className = 'sub';
      id.textContent = record.licenseId;
      first.append(customer, id);
      tr.appendChild(first);

      const limits = document.createElement('td');
      limits.textContent = `${record.maxClients || '不限'} 客户端 / ${record.maxProxies || '不限'} 转发`;
      tr.appendChild(limits);

      const expiry = document.createElement('td');
      expiry.textContent = expiryLabel(record);
      if (isExpired(record)) expiry.style.color = 'var(--danger)';
      tr.appendChild(expiry);

      const machine = document.createElement('td');
      const machineCode = document.createElement('span');
      machineCode.className = 'mono';
      machineCode.textContent = record.machineCode || '未绑定';
      machine.appendChild(machineCode);
      tr.appendChild(machine);

      const actions = document.createElement('td');
      const actionWrap = document.createElement('div');
      actionWrap.className = 'actions';
      const download = document.createElement('button');
      download.type = 'button';
      download.className = 'link-button';
      download.textContent = '下载';
      download.addEventListener('click', () => downloadRecord(record));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'link-button danger';
      remove.textContent = '删除';
      remove.addEventListener('click', () => deleteRecord(record));
      actionWrap.append(download, remove);
      actions.appendChild(actionWrap);
      tr.appendChild(actions);

      body.appendChild(tr);
    }
  }

  function downloadRecord(record) {
    const link = document.createElement('a');
    link.href = `/api/records/${encodeURIComponent(record.licenseId)}/download`;
    link.download = record.fileName || `${record.licenseId}.sigil`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function deleteRecord(record) {
    if (!window.confirm(`删除授权记录 ${record.licenseId}？已签发的 .sigil 文件不会被收回。`)) return;
    try {
      await api(`/api/records/${encodeURIComponent(record.licenseId)}`, { method: 'DELETE' });
      toast('记录已删除');
      await loadRecords();
    } catch (err) {
      toast(err.message, true);
    }
  }

  function currentPrivateKey() {
    return state.sessionKey || '';
  }

  function selectedValidity() {
    const value = $('validity').value;
    if (value === 'custom') {
      const date = $('customExpiry').value;
      if (!date) return { error: '请选择自定义到期日期' };
      const end = new Date(`${date}T23:59:59`);
      return { expiresAt: Math.floor(end.getTime() / 1000) };
    }
    const days = Number(value);
    if (!days) return { expiresAt: 0 };
    return { expiresAt: Math.floor(Date.now() / 1000) + days * 86400 };
  }

  async function submitIssue(event) {
    event.preventDefault();
    const button = $('issueButton');
    const validity = selectedValidity();
    if (validity.error) {
      toast(validity.error, true);
      return;
    }
    const payload = {
      privateKey: currentPrivateKey(),
      licenseId: $('licenseId').value.trim(),
      customer: $('customer').value.trim(),
      contact: $('contact').value.trim(),
      email: $('email').value.trim(),
      note: $('note').value.trim(),
      maxClients: Number($('maxClients').value || 0),
      maxProxies: Number($('maxProxies').value || 0),
      machineCode: $('machineCode').value.trim(),
      expiresAt: validity.expiresAt
    };
    if (!payload.licenseId) {
      toast('许可证 ID 不能为空', true);
      return;
    }
    button.disabled = true;
    button.textContent = '正在签名…';
    try {
      const result = await postJSON('/api/issue', payload);
      state.lastIssue = result;
      showIssueResult(result);
      toast('授权已生成');
      downloadLastIssue();
      await loadRecords();
    } catch (err) {
      toast(err.message, true);
    } finally {
      button.disabled = false;
      button.textContent = '生成并下载 .sigil';
    }
  }

  function showIssueResult(result) {
    $('issueResult').hidden = false;
    $('resultTitle').textContent = result.record && result.record.customer ? `${result.record.customer} 的授权` : '授权已生成';
    $('resultLicenseId').textContent = result.licenseId;
    $('resultKeyId').textContent = result.keyId;
    $('resultFileName').textContent = result.fileName;
    $('resultExpires').textContent = formatDate(result.record && result.record.expiresAt);
  }

  function base64ToBlob(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: 'application/octet-stream' });
  }

  function downloadLastIssue() {
    if (!state.lastIssue) return;
    const blob = base64ToBlob(state.lastIssue.license);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = state.lastIssue.fileName || `${state.lastIssue.licenseId}.sigil`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function copyPayload() {
    if (!state.lastIssue) return;
    const text = JSON.stringify(state.lastIssue.payload, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      toast('载荷 JSON 已复制');
    } catch {
      toast('复制失败，请检查浏览器权限', true);
    }
  }

  function readFileBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        const comma = text.indexOf(',');
        resolve(comma >= 0 ? text.slice(comma + 1) : text);
      };
      reader.onerror = () => reject(reader.error || new Error('读取文件失败'));
      reader.readAsDataURL(file);
    });
  }

  async function importMachineFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      const data = await readFileBase64(file);
      const result = await postJSON('/api/machine/decode', { data });
      if (!result.machineCode) throw new Error('文件中未找到机器码');
      $('machineCode').value = result.machineCode;
      toast('加密机器码已导入');
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function pickVerifyFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      $('verifyLicense').value = await readFileBase64(file);
      toast('已读取授权文件，点击校验');
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function submitVerify(event) {
    event.preventDefault();
    const license = $('verifyLicense').value.trim();
    if (!license) {
      toast('请提供授权内容', true);
      return;
    }
    try {
      const result = await postJSON('/api/verify', {
        license,
        publicKey: $('verifyPublicKey').value.trim()
      });
      const status = $('verifyStatus');
      status.className = `verify-status ${result.valid ? 'ok' : 'bad'}`;
      status.textContent = result.valid ? '签名校验通过' : `校验失败：${result.error || '未知错误'}`;
      $('verifyPayload').textContent = result.payload ? JSON.stringify(result.payload, null, 2) : '（无法解析载荷）';
      $('verifyResult').hidden = false;
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function submitKey(event) {
    event.preventDefault();
    const key = $('privateKey').value.trim();
    if (!key) {
      toast('请填写签发私钥', true);
      return;
    }
    try {
      const info = await postJSON('/api/key', { privateKey: key });
      state.sessionKey = key;
      sessionStorage.setItem(SESSION_KEY, key);
      state.keyInfo = info;
      $('privateKey').value = key;
      setKeyStatus();
      toast('签发密钥已载入');
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function clearKey() {
    state.sessionKey = '';
    state.keyInfo = null;
    sessionStorage.removeItem(SESSION_KEY);
    $('privateKey').value = '';
    await loadServerKey();
    toast('会话密钥已清除');
  }

  function bindTabs() {
    qsa('.tab').forEach((button) => {
      button.addEventListener('click', () => applyTab(button.dataset.tab));
    });
  }

  function bindForms() {
    $('regenId').addEventListener('click', () => {
      $('licenseId').value = generateLicenseId();
    });
    $('importMachine').addEventListener('click', () => $('machineFile').click());
    $('machineFile').addEventListener('change', importMachineFile);
    $('validity').addEventListener('change', () => {
      $('customExpiryField').hidden = $('validity').value !== 'custom';
    });
    $('issueForm').addEventListener('submit', submitIssue);
    $('downloadResult').addEventListener('click', downloadLastIssue);
    $('copyPayload').addEventListener('click', copyPayload);
    $('refreshRecords').addEventListener('click', loadRecords);
    $('verifyForm').addEventListener('submit', submitVerify);
    $('pickVerifyFile').addEventListener('click', () => $('licenseFile').click());
    $('licenseFile').addEventListener('change', pickVerifyFile);
    $('keyForm').addEventListener('submit', submitKey);
    $('clearKey').addEventListener('click', clearKey);
  }

  async function boot() {
    $('licenseId').value = generateLicenseId();
    bindTabs();
    bindForms();
    await loadServerKey();
    await loadRecords();
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
