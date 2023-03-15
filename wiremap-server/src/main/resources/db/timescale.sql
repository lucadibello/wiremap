
/* If not exist, create Packet table to save packets */
CREATE TABLE IF NOT EXISTS Packet (
    id INT NOT NULL GENERATED ALWAYS AS IDENTITY,
    time TIMESTAMP NOT NULL,
    protocol VARCHAR(10) NOT NULL,
    /* Mac Address */
    src_mac VARCHAR(17) NOT NULL,
    dst_mac VARCHAR(17) NOT NULL,

    /* IP (Both IPv4 and IPv6) */
    src_ip INET NOT NULL,
    dst_ip INET NOT NULL,
);

/* Convert table to hypertable */
SELECT create_hypertable('packet', 'time');


/* MORE COMPLEX EXAMPLE */
-- nyc_data_setup.sql
-- Timescale Inc.

-- Create table 'rides' which will store trip data
DROP TABLE IF EXISTS "rides";
CREATE TABLE "rides"(
    vendor_id TEXT,
    pickup_datetime TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    dropoff_datetime TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    passenger_count NUMERIC,
    trip_distance NUMERIC,
    pickup_longitude  NUMERIC,
    pickup_latitude   NUMERIC,
    rate_code         INTEGER,
    dropoff_longitude NUMERIC,
    dropoff_latitude  NUMERIC,
    payment_type INTEGER,
    fare_amount NUMERIC,
    extra NUMERIC,
    mta_tax NUMERIC,
    tip_amount NUMERIC,
    tolls_amount NUMERIC,
    improvement_surcharge NUMERIC,
    total_amount NUMERIC
);

-- Create hypertable for rides
-- This allows us to take advantage of timescaledb's space and time parititioning
SELECT create_hypertable('rides', 'pickup_datetime', 'payment_type', 2, create_default_indexes=>FALSE);
-- Create indexes (special look up tables/ pointers) on the following columns to speed up data retrieval
CREATE INDEX ON rides (vendor_id, pickup_datetime desc);
CREATE INDEX ON rides (pickup_datetime desc, vendor_id);
CREATE INDEX ON rides (rate_code, pickup_datetime DESC);
CREATE INDEX ON rides (passenger_count, pickup_datetime desc);