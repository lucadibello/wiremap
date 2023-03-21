# Config file explinations

## Indexer config

Configuration for the ElasticSearch Bulk Indexer that uses the [ElasticSearch Bulk API](https://www.elastic.co/guide/en/elasticsearch/reference/current/docs-bulk.html) to index large amounts of data in a performant manner.

### `itemsThreshold`

The number of items sent to ElasticSearch in a single bulk request. This is the number of items in the `items` array in the bulk request.

**Be careful** when changing this value. If you set it too high, you may run into memory issues. If you set it too low, you may run into performance issues due to the overhead of making more requests.

Performance testings with ~700k documents on a Mac Mini M1 16GB RAM:

![Performance graph](./assets/itemsThresholdPerformance.svg)

| itemsThreshold | Time to index |
|----------------|---------------|
| 1000           | ~44.8 s       |
| 5000           | ~28.8 s       |
| 10000          | ~21.6 s       |
| 20000          | ~21.0 s       |
