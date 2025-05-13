package repository

import (
	"context"

	"github.com/TuringGpt/status-page/pkg/promclient"
	"github.com/prometheus/common/model"
)

type PromRepository interface {
	ExecuteQuery(ctx context.Context, query string) (model.Value, error)
	ExecuteQueryWithRange(ctx context.Context, query string) (model.Value, error)
}

type promRepository struct {
	client *promclient.Client
}

func NewPromRepository(client *promclient.Client) PromRepository {
	return &promRepository{client: client}
}

func (r *promRepository) ExecuteQuery(ctx context.Context, query string) (model.Value, error) {
	return r.client.Query(ctx, query)
}

func (r *promRepository) ExecuteQueryWithRange(ctx context.Context, query string) (model.Value, error) {
	return r.client.QueryWithRange(ctx, query)
}
