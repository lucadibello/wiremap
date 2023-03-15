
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