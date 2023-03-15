package ch.supsi.wiremap.config;

public class Tables {

    public static final String PACKETS_TABLE_SQL = """
            CREATE TABLE IF NOT EXISTS packets (
                time TIMESTAMPTZ NOT NULL,
                scan_id INT NOT NULL,
                host_id INT NOT NULL,
                source_ip INET NOT NULL,
                destination_ip INET NOT NULL,
                source_mac MACADDR NOT NULL,
                destination_mac MACADDR NOT NULL,
                packet_type VARCHAR(255) NOT NULL
            );
            """;
}
