package graph

import (
	"context"
	"github.com/lucadibello/Wiremap/decoder/internal/config"
	"fmt"

	"github.com/hasura/go-graphql-client"
)

type GraphQLDriver struct {
	client *graphql.Client
}

type CreateNewScanResponse struct {
	ID           int
	TotalHosts   int
	TotalPackets int
}

type CreateScanInput struct {
	Filename     string `json:"filename"`
	TotalHosts   int    `json:"totalHosts"`
	TotalPackets int    `json:"totalPackets"`
	FileSize     int    `json:"fileSize"`
	HostIDs      []int  `json:"hostIDs"`
}

func NewGraphQLDriver(config *config.Config) *GraphQLDriver {
	client := graphql.NewClient(config.Gateway.Url, nil)
	return &GraphQLDriver{
		client: client,
	}
}

func (g *GraphQLDriver) CreateNewScan(input *CreateScanInput) (*CreateNewScanResponse, error) {
	// Graphql mutation
	/*
		mutation CreateScan($input: CreateScanInput!) {
			createScan(input: $input) {
				id
				totalHosts
				totalPackets
			}
		}
	*/

	var m struct {
		CreateScan struct {
			ID           graphql.Int `graphql:"id"`
			TotalHosts   graphql.Int `graphql:"totalHosts"`
			TotalPackets graphql.Int `graphql:"totalPackets"`
		} `graphql:"createScan(input: $input)"`
	}

	// Define variables for graphql-client
	variables := map[string]interface{}{
		"input": CreateScanInput{
			Filename:     input.Filename,
			TotalHosts:   input.TotalHosts,
			TotalPackets: input.TotalPackets,
			FileSize:     input.FileSize,
			HostIDs:      input.HostIDs,
		},
	}

	// Execute mutation
	fmt.Println("Executing mutation...")
	err := g.client.Mutate(context.TODO(), &m, variables)
	if err != nil {
		return nil, err
	}
	fmt.Println("Mutation executed successfully")

	// Print generated query
	fmt.Println("Generated query:")
	return &CreateNewScanResponse{
		ID:           int(m.CreateScan.ID),
		TotalHosts:   int(m.CreateScan.TotalHosts),
		TotalPackets: int(m.CreateScan.TotalPackets),
	}, nil
}
