package elastic

import (
	"bytes"
	"encoding/json"
	"errors"
)

type ElasticSearchResponse struct {
	Took     int64 `json:"took"`
	TimedOut bool  `json:"timed_out"`
	Shards   struct {
		Total      int64 `json:"total"`
		Successful int64 `json:"successful"`
		Skipped    int64 `json:"skipped"`
		Failed     int64 `json:"failed"`
	} `json:"_shards"`
	Hits struct {
		Total struct {
			Value    int64  `json:"value"`
			Relation string `json:"relation"`
		} `json:"total"`
		MaxScore float64 `json:"max_score"`
		Hits     []struct {
			Index  string          `json:"_index"`
			Type   string          `json:"_type"`
			ID     string          `json:"_id"`
			Score  float64         `json:"_score"`
			Source json.RawMessage `json:"_source"`
		} `json:"hits"`
	} `json:"hits"`
}

func (e *Elastic) SearchDocuments(index string, query interface{}) (*ElasticSearchResponse, error) {
	// Marshal the query to JSON
	jsonQuery, err := json.Marshal(query)

	// Check if there was an error
	if err != nil {
		// Return the error
		return nil, err
	}

	// Search for the documents
	res, err := e.Client.Search(
		e.Client.Search.WithIndex(index),
		e.Client.Search.WithBody(bytes.NewReader(jsonQuery)),
		e.Client.Search.WithTrackTotalHits(true),
		e.Client.Search.WithPretty(),
	)

	// Check if there was an error
	if err != nil || res.IsError() {
		// Return the error
		return nil, errors.New("error while searching for documents. Elastic response: " + res.String())
	}

	// Create a new search response
	var searchResponse ElasticSearchResponse

	// Unmarshal the response
	err = json.NewDecoder(res.Body).Decode(&searchResponse)

	// Check if there was an error
	if err != nil {
		// Return the error
		return nil, err
	}

	// Return the response
	return &searchResponse, nil
}

func (e *Elastic) CountDocuments(index string, query interface{}) (int64, error) {
	// Marshal the query to JSON
	jsonQuery, err := json.Marshal(query)

	// Check if there was an error
	if err != nil {
		// Return the error
		return 0, err
	}

	// Count the documents
	res, err := e.Client.Count(
		e.Client.Count.WithIndex(index),
		e.Client.Count.WithBody(bytes.NewReader(jsonQuery)),
		e.Client.Count.WithPretty(),
	)

	// Check if there was an error
	if err != nil || res.IsError() {
		// Return the error
		return 0, errors.New("error while counting documents. Elastic response: " + res.String())
	}

	// Create a new count response
	var countResponse struct {
		Count int64 `json:"count"`
	}

	// Unmarshal the response
	err = json.NewDecoder(res.Body).Decode(&countResponse)

	// Check if there was an error
	if err != nil {
		// Return the error
		return 0, err
	}

	// Return the response
	return countResponse.Count, nil
}
