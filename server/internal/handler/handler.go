package handler

import (
	"encoding/json"
	"net/http"

	"github.com/TuringGpt/status-page/internal/service"
)

type APIHandler struct {
	service service.QueryService
}

func NewAPIHandler(s service.QueryService) *APIHandler {
	return &APIHandler{service: s}
}

func (h *APIHandler) QueryHandler(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("query")
	if query == "" {
		http.Error(w, `{"error": "query parameter is required"}`, http.StatusBadRequest)
		return
	}

	result, err := h.service.ExecuteQuery(r.Context(), query)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}
func (h *APIHandler) QueryHandlerWithRange(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("query")
	if query == "" {
		http.Error(w, `{"error": "query parameter is required"}`, http.StatusBadRequest)
		return
	}

	result, err := h.service.ExecuteQueryWithRange(r.Context(), query)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}
