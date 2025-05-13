package service

import (
	"context"

	"github.com/TuringGpt/status-page/internal/repository"
	"github.com/prometheus/common/model"
)

type QueryService interface {
	ExecuteQuery(ctx context.Context, query string) (model.Value, error)
	ExecuteQueryWithRange(ctx context.Context, query string) (model.Value, error)
}

type queryService struct {
	repo repository.PromRepository
}

func NewQueryService(repo repository.PromRepository) QueryService {
	return &queryService{repo: repo}
}

func (s *queryService) ExecuteQuery(ctx context.Context, query string) (model.Value, error) {
	if query == "" {
		return nil, nil
	}
	return s.repo.ExecuteQuery(ctx, query)
}
func (s *queryService) ExecuteQueryWithRange(ctx context.Context, query string) (model.Value, error) {
	if query == "" {
		return nil, nil
	}
	return s.repo.ExecuteQueryWithRange(ctx, query)
}
