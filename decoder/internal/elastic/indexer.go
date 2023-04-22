package elastic

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"

	"github.com/lucadibello/Wiremap/decoder/internal/converter"
)

type IndexableDocument struct{}

type bulkResponse struct {
	Errors bool `json:"errors"`
	Items  []struct {
		Index struct {
			ID     string `json:"_id"`
			Result string `json:"result"`
			Status int    `json:"status"`
			Error  struct {
				Type   string `json:"type"`
				Reason string `json:"reason"`
				Cause  struct {
					Type   string `json:"type"`
					Reason string `json:"reason"`
				} `json:"caused_by"`
			} `json:"error"`
		} `json:"index"`
	} `json:"items"`
}

func (e *Elastic) IndexDocument(index string, document interface{}) error {
	// Marshal the document to JSON
	jsonDocument, err := json.Marshal(document)

	// Check if there was an error
	if err != nil {
		// Return the error
		return err
	}

	// Create the index request
	res, err := e.Client.Index(index, bytes.NewReader(jsonDocument))

	// Check if there was an error
	if err != nil || res.IsError() {
		// Return the error
		return errors.New("error while indexing document. Elastic response: " + res.String())
	}

	// Return nil
	return nil
}

func (e *Elastic) BulkIndexDocuments(index string, documents []*converter.IndexablePacket) error {

	// Create empty buffer
	buf := bytes.Buffer{}

	// Setup some counters
	totalBatches := len(documents) / e.Config.Elastic.Indexer.ItemsThreshold
	currentBatch := 0
	totalErrors := 0
	bufferItems := 0
	totalIndexed := 0
	raw := make(map[string]interface{})
	blk := bulkResponse{}

	if len(documents) < e.Config.Elastic.Indexer.ItemsThreshold {
		totalBatches = 1
	} else if len(documents)%e.Config.Elastic.Indexer.ItemsThreshold != 0 {
		totalBatches++
	}

	// Notify the user
	e.Logger.Printf("Indexing %d documents in %d batches...", len(documents), totalBatches)

	// Iterate over all documents and create the bulk request
	for i, document := range documents {
		// Increment the buffer items counter
		bufferItems++

		// Create the metadata
		meta := []byte(`{ "index" : { "_index" : "` + index + `" } }` + "\n")

		// Decode document to JSON
		data, err := json.Marshal(document)
		if err != nil {
			e.Logger.Println(err)
		}

		// Append newline to payload
		data = append(data, "\n"...)

		// Append payloads to buffer
		buf.Grow(len(meta) + len(data))
		buf.Write(meta)
		buf.Write(data)

		// When threshold is reached, send the bulk request
		if i%e.Config.Elastic.Indexer.ItemsThreshold == 0 {
			// Increment the batch counter
			currentBatch++

			// Notify the user
			e.Logger.Printf("Indexing batch %d/%d...", currentBatch, totalBatches)

			// Send the bulk request
			res, err := e.Client.Bulk(bytes.NewReader(buf.Bytes()), e.Client.Bulk.WithIndex(index))
			if err != nil {
				// Create new error and return it
				return errors.New("error while indexing batch " + err.Error())
			} else if res.IsError() {
				totalErrors += bufferItems
				if err := json.NewDecoder(res.Body).Decode(&raw); err != nil {
					return errors.New("error parsing the response body " + err.Error())
				} else {
					return fmt.Errorf("  Error: [%d] %s: %s",
						res.StatusCode,
						raw["error"].(map[string]interface{})["type"],
						raw["error"].(map[string]interface{})["reason"],
					)
				}
			} else {

				// Check if the success response is actually a success...
				if err := json.NewDecoder(res.Body).Decode(&blk); err != nil {
					return errors.New("error parsing the response body " + err.Error())
				} else {
					for _, d := range blk.Items {
						if d.Index.Status > 201 {
							totalErrors++

							// Notify the user
							e.Logger.Printf("  Error: [%d] %s: %s",
								d.Index.Status,
								d.Index.Error.Type,
								d.Index.Error.Reason,
							)
						} else {
							totalIndexed++
						}
					}
				}
			}
			// Reset the buffer + items counter
			buf.Reset()
			bufferItems = 0
		}
	}

	// Return nil
	return nil
}
