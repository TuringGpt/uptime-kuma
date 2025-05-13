package promclient

import (
	"context"
	"time"

	"github.com/prometheus/client_golang/api"
	v1 "github.com/prometheus/client_golang/api/prometheus/v1"
	"github.com/prometheus/common/model"
)

type Client struct {
	api v1.API
}

func NewClient(url string) (*Client, error) {
	client, err := api.NewClient(api.Config{
		Address: url,
	})
	if err != nil {
		return nil, err
	}
	return &Client{
		api: v1.NewAPI(client),
	}, nil
}

func (c *Client) Query(ctx context.Context, query string) (model.Value, error) {
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()

	result, _, err := c.api.Query(ctx, query, time.Now())
	return result, err
}

func (c *Client) QueryWithRange(ctx context.Context, query string) (model.Value, error) {
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()

	now := time.Now()
	daysAgo := now.Add(-7 * 24 * time.Hour)

	r := v1.Range{
		Start: daysAgo,
		End:   time.Now(),
		Step:  5 * time.Minute,
	}
	result, _, err := c.api.QueryRange(ctx, query, r)
	return result, err
}
