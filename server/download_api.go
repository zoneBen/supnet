// Copyright 2026 The supnet Authors
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

package server

import (
	"encoding/json"
	"fmt"
	"net/http"
	"sort"
	"time"

	"github.com/gorilla/mux"

	"supnet/pkg/msg"
	serverauth "supnet/server/auth"
)

// DownloadTask tracks a server-issued download on a client.
type DownloadTask struct {
	TaskID       string `json:"taskId"`
	ClientID     string `json:"clientId"`
	URL          string `json:"url"`
	SavePath     string `json:"savePath"`
	SHA256       string `json:"sha256,omitempty"`
	Status       string `json:"status"`
	Progress     int    `json:"progress"`
	Received     int64  `json:"received"`
	Total        int64  `json:"total"`
	ActualSHA256 string `json:"actualSha256,omitempty"`
	Error        string `json:"error,omitempty"`
	CreatedAt    int64  `json:"createdAt"`
	UpdatedAt    int64  `json:"updatedAt"`
}

func writeDownloadJSON(w http.ResponseWriter, code int, msg string, data interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": code,
		"msg":  msg,
		"data": data,
	})
}

// handleDownloadResp updates the task store from client progress reports.
func (ctl *Control) handleDownloadResp(m msg.Message) {
	resp := m.(*msg.DownloadResp)
	if ctl.service != nil {
		ctl.service.updateDownloadTask(resp)
	}
}

func (svr *Service) updateDownloadTask(resp *msg.DownloadResp) {
	svr.downloadMu.Lock()
	defer svr.downloadMu.Unlock()
	t, ok := svr.downloadTasks[resp.TaskID]
	if !ok {
		return
	}
	if resp.Status != "" {
		t.Status = resp.Status
	}
	t.Progress = resp.Progress
	t.Received = resp.Received
	t.Total = resp.Total
	if resp.Path != "" {
		t.SavePath = resp.Path
	}
	if resp.SHA256 != "" {
		t.ActualSHA256 = resp.SHA256
	}
	if resp.Error != "" {
		t.Error = resp.Error
	}
	t.UpdatedAt = time.Now().Unix()
}

// StartDownload asks a client to download a file.
// POST /api/clients/{id}/download
func (svr *Service) StartDownload(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "downloads:manage") {
		return
	}
	clientID := mux.Vars(r)["id"]

	var req struct {
		URL      string `json:"url"`
		SavePath string `json:"savePath"`
		SHA256   string `json:"sha256"`
		Timeout  int    `json:"timeout"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeDownloadJSON(w, 400, "无效的请求参数", nil)
		return
	}
	if req.URL == "" || req.SavePath == "" {
		writeDownloadJSON(w, 400, "url 与 savePath 均为必填", nil)
		return
	}

	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		writeDownloadJSON(w, 404, "客户端未找到", nil)
		return
	}

	now := time.Now().Unix()
	task := &DownloadTask{
		TaskID:    fmt.Sprintf("%s_%d", clientID, time.Now().UnixNano()),
		ClientID:  clientID,
		URL:       req.URL,
		SavePath:  req.SavePath,
		SHA256:    req.SHA256,
		Status:    "pending",
		CreatedAt: now,
		UpdatedAt: now,
	}

	svr.downloadMu.Lock()
	svr.downloadTasks[task.TaskID] = task
	svr.downloadMu.Unlock()

	err := ctl.msgDispatcher.Send(&msg.DownloadReq{
		RunID:    clientID,
		TaskID:   task.TaskID,
		URL:      req.URL,
		SavePath: req.SavePath,
		SHA256:   req.SHA256,
		Timeout:  req.Timeout,
	})
	if err != nil {
		svr.downloadMu.Lock()
		task.Status = "failed"
		task.Error = "发送下载指令失败: " + err.Error()
		task.UpdatedAt = time.Now().Unix()
		svr.downloadMu.Unlock()
		writeDownloadJSON(w, 500, task.Error, nil)
		return
	}

	writeDownloadJSON(w, 200, "", task)
}

// ListDownloads returns all download tasks, newest first.
// GET /api/downloads
func (svr *Service) ListDownloads(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "downloads:view") {
		return
	}
	clientID := r.URL.Query().Get("clientId")

	svr.downloadMu.Lock()
	list := make([]*DownloadTask, 0, len(svr.downloadTasks))
	for _, t := range svr.downloadTasks {
		if clientID != "" && t.ClientID != clientID {
			continue
		}
		list = append(list, t)
	}
	svr.downloadMu.Unlock()

	sort.Slice(list, func(i, j int) bool { return list[i].CreatedAt > list[j].CreatedAt })
	writeDownloadJSON(w, 200, "", list)
}

// GetDownload returns a single download task.
// GET /api/downloads/{taskId}
func (svr *Service) GetDownload(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "downloads:view") {
		return
	}
	taskID := mux.Vars(r)["taskId"]
	svr.downloadMu.Lock()
	t, ok := svr.downloadTasks[taskID]
	svr.downloadMu.Unlock()
	if !ok {
		writeDownloadJSON(w, 404, "任务未找到", nil)
		return
	}
	writeDownloadJSON(w, 200, "", t)
}
