package main

import (
	"log"
	"net/http"

	"github.com/TuringGpt/status-page/internal/config"
	"github.com/TuringGpt/status-page/internal/handler"
	"github.com/TuringGpt/status-page/internal/repository"
	"github.com/TuringGpt/status-page/internal/service"
	"github.com/TuringGpt/status-page/pkg/promclient"
)

func main() {
	cfg, err := config.Load("configs/config.yaml")
	if err != nil {
		log.Fatal("Failed to load config:", err)
	}

	promClient, err := promclient.NewClient(cfg.Prometheus.URL)
	if err != nil {
		log.Fatal("Failed to create Prometheus client:", err)
	}

	promRepo := repository.NewPromRepository(promClient)
	queryService := service.NewQueryService(promRepo)
	router := handler.NewRouter(queryService)

	log.Printf("Starting server on :%s", cfg.Server.Port)
	if err := http.ListenAndServe(":"+cfg.Server.Port, router); err != nil {
		log.Fatal("Server failed:", err)
	}
}
